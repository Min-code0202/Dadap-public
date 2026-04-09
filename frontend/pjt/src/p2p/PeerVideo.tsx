import React, { useEffect, useRef, useState } from 'react';
import { initPeerWithShortId } from './peerId';

const PeerVideo: React.FC = () => {
  const myVideoRef = useRef<HTMLVideoElement | null>(null);
  const friendVideoRef = useRef<HTMLVideoElement | null>(null);
  const [peer, setPeer] = useState<any>(null);
  const [myStream, setMyStream] = useState<MediaStream | null>(null);
  const [myId, setMyId] = useState<string>('');
  const [friendId, setFriendId] = useState<string>('');
  const currentCallRef = React.useRef<any>(null);

  useEffect(() => {
    const p = initPeerWithShortId({
      host: import.meta.env.VITE_PEER_HOST || 'localhost',
      port: Number(import.meta.env.VITE_PEER_PORT || 9000),
      path: import.meta.env.VITE_PEER_PATH || '/dadab-peer',
      secure: String(import.meta.env.VITE_PEER_SECURE || 'false').toLowerCase() === 'true',
      config: {
        iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
      }
    }, 'peerId', 6, 3);

    p.on('open', (id: string) => {
      setMyId(id);
      console.log('Peer open id=', id);
    });

    // ?먮윭/?곹깭 濡쒓렇 異붽?
    p.on('error', (err: any) => {
      console.error('Peer error:', err);
      // ID 異⑸룎 ?깆쑝濡??곌껐??遺덇??ν븳 寃쎌슦 濡쒖뺄 ??μ냼??peerId ?쒓굅 ???ъ떆??
      const msg = err && (err.type || err.message || '').toString();
      if (msg.includes('unavailable-id') || /ID/.test(msg) || /Could not connect to peer/.test(msg)) {
        try {
          localStorage.removeItem('peerId');
        } catch (e) {}
        // ??id濡??ъ깮?깊븯?꾨줉 ?섏씠吏 由щ줈??
        setTimeout(() => window.location.reload(), 500);
      }
    });

    p.on('disconnected', () => {
      console.warn('Peer disconnected');
    });

    p.on('close', () => {
      console.warn('Peer closed');
    });

    p.on('call', (call: any) => {
      // ?꾧뎔媛 嫄몃㈃ ???ㅽ듃由쇱씠 ?덉쑝硫??듯븯怨? ?곷? ?ㅽ듃由쇱쓣 諛쏆븘 ?곌껐
      if (myStream) {
        call.answer(myStream);
      } else {
        call.answer();
      }
      currentCallRef.current = call;
      call.on('close', () => { currentCallRef.current = null; });
      call.on('stream', (remoteStream: MediaStream) => {
        if (friendVideoRef.current) friendVideoRef.current.srcObject = remoteStream;
      });
    });

    setPeer(p);

    return () => {
      try {
        p.destroy();
      } catch (e) {
        /* ignored */
      }
    };
  }, [myStream]);

  async function getMedia() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setMyStream(stream);
      if (myVideoRef.current) {
        myVideoRef.current.srcObject = stream;
        myVideoRef.current.muted = true; // 濡쒖뺄 ?먯퐫 諛⑹?
      }
      // ?꾩옱 ?듯솕媛 ?덉쑝硫??≪떊 ?몃옓??移대찓???몃옓?쇰줈 援먯껜
      const call = currentCallRef.current;
      if (call && call.peerConnection) {
        try {
          const sender = call.peerConnection.getSenders().find((s: any) => s.track && s.track.kind === 'video');
          const camTrack = stream.getVideoTracks()[0];
          if (sender && camTrack) {
            await sender.replaceTrack(camTrack);
            console.log('Replaced sender track with camera');
          }
        } catch (e) {
          console.error('replaceTrack (getMedia) failed', e);
        }
      }
    } catch (err) {
      console.error('getUserMedia failed', err);
      alert('移대찓??留덉씠??沅뚰븳???덉슜?댁＜?몄슂.');
    }
  }

  function callUser() {
    if (!peer) return alert('Peer媛 珥덇린?붾릺吏 ?딆븯?듬땲??');
    if (!friendId) return alert('?곷? Peer ID瑜??낅젰?섏꽭??');
    if (!myStream) return alert('癒쇱? 移대찓?쇰? 耳쒖꽭??');

    const call = peer.call(friendId, myStream);
    currentCallRef.current = call;
    call.on('close', () => { currentCallRef.current = null; });
    call.on('stream', (remoteStream: MediaStream) => {
      if (friendVideoRef.current) friendVideoRef.current.srcObject = remoteStream;
    });
  }

  function endCall() {
    try {
      if (currentCallRef.current) {
        currentCallRef.current.close();
        currentCallRef.current = null;
      }
    } catch (e) {
      console.error('endCall error', e);
    }

    // ???ㅽ듃由??뺣━(?듭뀡: ?붾㈃?꾧린)
    if (myStream) {
      myStream.getTracks().forEach((t) => t.stop());
      setMyStream(null);
    }
    if (myVideoRef.current) myVideoRef.current.srcObject = null;
  }

  async function startScreenShare() {
    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
      // 誘몃━蹂닿린 援먯껜
      if (myVideoRef.current) myVideoRef.current.srcObject = screenStream;

      // ?꾩옱 ?곌껐以묒씤 ?듯솕媛 ?덉쑝硫??≪떊 ?몃옓 援먯껜
      const call = currentCallRef.current;
      if (call && call.peerConnection && myStream) {
        try {
          const sender = call.peerConnection.getSenders().find((s: any) => s.track && s.track.kind === 'video');
          const screenTrack = screenStream.getVideoTracks()[0];
          if (sender && screenTrack) {
            await sender.replaceTrack(screenTrack);
          }

          // ?붾㈃ 怨듭쑀 醫낅즺 ??移대찓???몃옓?쇰줈 援먯껜
          screenTrack.onended = async () => {
            try {
              const camTrack = myStream.getVideoTracks()[0];
              if (sender && camTrack) await sender.replaceTrack(camTrack);
              if (myVideoRef.current && myStream) myVideoRef.current.srcObject = myStream;
            } catch (e) {
              console.error('restore camera track failed', e);
            }
          };
        } catch (e) {
          console.error('replaceTrack failed', e);
        }
      } else {
        // ?붾㈃ 怨듭쑀 醫낅즺 ??移대찓?쇰줈 蹂듦?
        const track = screenStream.getVideoTracks()[0];
        track.onended = () => {
          if (myVideoRef.current && myStream) myVideoRef.current.srcObject = myStream;
        };
      }
    } catch (err) {
      console.error('?붾㈃怨듭쑀 ?ㅽ뙣', err);
      alert('?붾㈃ 怨듭쑀瑜??덉슜?섏꽭??');
    }
  }

  return (
    <div className="peer-video-component">
      <h3>1:1 ?붿긽 ?뚯뒪??(濡쒖뺄)</h3>
      <div style={{ display: 'flex', gap: 12 }}>
        <div>
          <div>??鍮꾨뵒??/div>
          <video ref={myVideoRef} autoPlay playsInline style={{ width: 320, height: 240, background: '#000' }} />
        </div>
        <div>
          <div>?곷? 鍮꾨뵒??/div>
          <video ref={friendVideoRef} autoPlay playsInline style={{ width: 320, height: 240, background: '#000' }} />
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <button onClick={getMedia} style={{ marginRight: 8 }}>移대찓??留덉씠??耳쒓린</button>
        <button onClick={startScreenShare} style={{ marginRight: 8 }}>?붾㈃怨듭쑀 ?쒖옉</button>
        <span style={{ marginLeft: 8 }}>??Peer ID: {myId || '珥덇린??以?..'}</span>
      </div>

      <div style={{ marginTop: 12 }}>
        <input value={friendId} onChange={(e) => setFriendId(e.target.value)} placeholder="?곷? Peer ID ?낅젰" />
        <button onClick={callUser} style={{ marginLeft: 8 }}>?꾪솕嫄멸린</button>
        <button onClick={endCall} style={{ marginLeft: 8, background: '#e53e3e', color: '#fff' }}>醫낅즺</button>
      </div>
    </div>
  );
};

export default PeerVideo;


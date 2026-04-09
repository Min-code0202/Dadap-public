import React, { useEffect, useRef, useState } from 'react';
import { initPeerWithShortId } from '../../p2p/peerId';

const PeerVideo: React.FC = () => {
  const myVideoRef = useRef<HTMLVideoElement | null>(null);
  const friendVideoRef = useRef<HTMLVideoElement | null>(null);
  const [peer, setPeer] = useState<any>(null);
  const [myStream, setMyStream] = useState<MediaStream | null>(null);
  const [myId, setMyId] = useState<string>('');
  const [friendId, setFriendId] = useState<string>('');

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

    p.on('call', (call: any) => {
      // ?꾧뎔媛 嫄몃㈃ ???ㅽ듃由쇱씠 ?덉쑝硫??듯븯怨? ?곷? ?ㅽ듃由쇱쓣 諛쏆븘 ?곌껐
      if (myStream) {
        call.answer(myStream);
      } else {
        call.answer();
      }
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
    call.on('stream', (remoteStream: MediaStream) => {
      if (friendVideoRef.current) friendVideoRef.current.srcObject = remoteStream;
    });
  }

  async function startScreenShare() {
    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
      // 誘몃━蹂닿린 援먯껜
      if (myVideoRef.current) myVideoRef.current.srcObject = screenStream;

      // ?붾㈃ 怨듭쑀 醫낅즺 ??移대찓?쇰줈 蹂듦?
      const track = screenStream.getVideoTracks()[0];
      track.onended = () => {
        if (myVideoRef.current && myStream) myVideoRef.current.srcObject = myStream;
      };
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
      </div>
    </div>
  );
};

export default PeerVideo;


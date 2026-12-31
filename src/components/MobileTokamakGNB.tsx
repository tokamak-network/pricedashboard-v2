import '../css/gnb_mobile.css';
import '@fontsource/titillium-web';

// 메뉴가 하나뿐이라 슬라이드 동작 없이 가운데에 고정해서 보여준다.
function MobileTokamakGNB() {
  return (
    <div
      className="gnb_mobile_header"
      style={{ fontFamily: 'Titillium Web, sans-serif', justifyContent: 'center' }}
    >
      <a className="gnb_mobile_menu" href="https://tokamak.network/#/">
        Tokamak Network
      </a>
    </div>
  );
}

export default MobileTokamakGNB;

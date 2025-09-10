import React from 'react'

const Footer = () => {
  return (
    <section id='footer' role='contentinfo'>
      <div className="footer_inner">
        <div className="footer_text">
          <span>Leechaeyeon</span>
          <span>qpxl7766@naver.com</span>
        </div>
        <div className="footer_infor">
          <div className="left">
            <div className="title">
              <a href="/">sign up</a>
            </div>
            <p>회원가입을 하시면 댓글과 게시판 기능을 사용할 수 있어요.</p>
          </div>
          <div className="right">
            <h3>social</h3>
            <ul>
              <li>
                  <a href="/">1차 포트폴리오</a>
                  <em>클릭하시면 1차 포트폴리오로 이동할 수 있습니다.</em>
              </li>
              <li>
                  <a href="/">2차 포트폴리오</a>
                  <em>클릭하시면 2차 포트폴리오로 이동할 수 있습니다.</em>
              </li>
              <li>
                  <a href="/">팀프로젝트_1</a>
                  <em>클릭하시면 팀프로젝트_1로 이동할 수 있습니다.</em>
              </li>
              <li>
                  <a href="/">팀프로젝트_2</a>
                  <em>클릭하시면 팀프로젝트_2로 이동할 수 있습니다.</em>
              </li>
              <li>
                  <a href="https://github.com/">github</a>
                  <em>클릭하시면 github로 이동하여 코딩을 다운 받을 수 있습니다.</em>
              </li>
              <li>
                  <a href="https://gsap.com/docs/v3/Installation/?tab=npm&module=esm&require=false&plugins=ScrollTrigger">gsap</a>
                  <em>클릭하시면 gsap 웹페이지로 이동하여 설명을 확인할 수 있습니다.</em>
              </li>
              <li>
                  <a href="https://ko.react.dev/">react</a>
                  <em>클릭하시면 react로 작성한 웹페이지로 이동할 수 있습니다.</em>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer_bottom">
            &copy; qpxl7766<br />
            이 사이트는 포트폴리오로 상업용으로 사용되지 않습니다.
            <br />
            참조사이트 쭉~~~ 기입해주세요

        </div>
      </div>
    </section>
  )
}

export default Footer

const Link = () => {
  
    document.querySelectorAll('a[href^="#"]').forEach((el)=>{
        el.addEventListener("click",function(e){
            e.preventDefault();

            const targetId = this.getAttribute("href");
            //네비게이션에서 Site 를 클릭했을 때 site의 아이디값을 targetId 에 넣어줘라
            const targetElement = document.querySelector(targetId);

            if(targetElement){
                targetElement.scrollIntoView({behavior:"smooth"});
            }
        });
    });

}

export default Link

//a[href^="#"] : a태그 중에서 속성값이 href 다음에 "=#" 으로 시작하는 값을 가져오는 명령어
// el : a[href^="#"] 하나하나 선택
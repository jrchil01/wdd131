const article = document.querySelector("#article");

function showArticle(){
    if(window.innerWidth < 700){
        article.hidden = true;
    }else if(window.innerWidth >= 700){
        article.hidden = false;
    }
}

window.onresize = showArticle;
showArticle();
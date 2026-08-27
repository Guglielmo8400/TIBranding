function changePage(pageid){
    setInvisible();
    document.getElementById(pageid).style.display = 'block';
}

function setInvisible(){
    document.getElementById('main').style.display = 'none';
    document.getElementById('3BOOL').style.display = 'none';
    document.getElementById('4BOOL').style.display = 'none';
    document.getElementById('UITB').style.display = 'none';
    document.getElementById('56BO').style.display = 'none';
    document.getElementById('5OS').style.display = 'none';
    document.getElementById('6OS').style.display = 'none';
    document.getElementById('eval').style.display = 'none';
}
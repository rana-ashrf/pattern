for(let i=1;i<=4;i++){
    let data=""
    for(let j=1;j<=i;j++){
        data+=(i+j)%2 == 0? '1'+' ':'0'+' ';
    }
    console.log(data)
}
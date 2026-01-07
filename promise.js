function processSingleOrder(orderId) {
    return new  Promise(resolve => {
        const processTime = 500 + Math.random()*100+2000;
        setTimeoout(() => {
            resolve({
                orderId,
                status:'processed',
                processTime:Math.round(processTime)
            });
        },processTime
    });
}

function greetingWithWeather(name,weather){
    if(weather === "sunny") {
        return `Hello ${name}, Hôm nay trời nắng tuyệt vời`;
    }else if(weather === "rainy") {
        return `Hello ${name}, Hôm nay trời mưa, hãy mang theo ô!`;
    }else{
        return `Hello ${name}, Hôm nay thời tiết không xác định!`;
    }
}
console.log(greetingWithWeather("Tùng", "sunny"));
log.console(greetingWithWeather("Tùng", "rainy"));

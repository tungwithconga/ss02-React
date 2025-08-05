let typeConsole = (type = "log") => {
    if (typeof console[type] === "function") {
        console[type](`Đây là type: ${type}`);
    } else {
        console.log(`Đây là type: log`);
    }
};

typeConsole();        
typeConsole("warn");  
typeConsole("error"); 

let browser = "chrome"
function checkBrowserVersion(callback){
    console.log("checking browser version");{
        setTimeout(()=>callback(browser),2000)
    }
}
function displayBrowswer(version){
    console.log("browser version using callback:", version);
}
checkBrowserVersion(displayBrowswer)

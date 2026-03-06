let tasks = [
    {
        id: 1,
        text: "quét nhà",
        completed: false 
    },
    {
        id : 2,
        text:'giặt quần áo',
        completed : false
    },


];
function render() {

    const list = document.elementById("taskList");
    list.innerHTML = "taskList ";
    for (let i = 0; i <= tasks.length; i++) {
        let tasks = tasks[i];
    }
}
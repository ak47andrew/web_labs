function update_text(value) {
    document.getElementById("pb_text").textContent = `${value}%`
}
update_text(0)

function func(event) {
    const pb = document.getElementById("pb");
    pb.value += 1;
    update_text(pb.value);
}
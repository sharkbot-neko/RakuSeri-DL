function get_seri_source() {
	const seri_dl = document.querySelector("img[alt='いま競っている絵']")
	if (!seri_dl) {
  		return {error: "現在は競っていません。", status: "error"};
	}
	return {status: "ok", image_src: seri_dl.src};
}

const dl_button = document.createElement("button");
dl_button.textContent = "ダウンロード"
dl_button.addEventListener("click", () => {
    const source = get_seri_source()
    if (source.status == "error") {
        alert(source.error)
        return;
    }
    window.open(source.image_src)
})
document.getElementById("hz").appendChild(dl_button)

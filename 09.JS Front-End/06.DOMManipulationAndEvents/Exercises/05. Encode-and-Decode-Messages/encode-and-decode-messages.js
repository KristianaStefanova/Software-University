document.addEventListener('DOMContentLoaded', solve);

function solve() {
    const encodeFormRef = document.getElementById("encode");
    const decodeFormRef = document.getElementById("decode");
    const [encodeTextareaRef, decodeTextareaRef] = document.querySelectorAll("textarea");

    encodeFormRef.addEventListener("submit", onEncodeMsg);
    decodeFormRef.addEventListener("submit", onDecodeMsg)

    function onEncodeMsg(e) {
        e.preventDefault();

        const textMessage = encodeTextareaRef.value.trim();

        if (!textMessage) {
            return;
        }

        const encodedMessage = [...textMessage]
            .map(char => String.fromCharCode(char.charCodeAt(0) + 1))
            .join("");

        decodeTextareaRef.value = encodedMessage;
        encodeTextareaRef.value = "";
    }

    function onDecodeMsg(e) {

        e.preventDefault();

        const encodedMessage = decodeTextareaRef.value.trim();

        if (!encodedMessage) {
            return;
        }

        const decodedMessage = [...encodedMessage]
            .map(char => String.fromCharCode(char.charCodeAt(0) - 1))
            .join("");

        decodeTextareaRef.value = decodedMessage;
    }
}

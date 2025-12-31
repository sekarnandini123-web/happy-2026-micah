const message = `happy new year bjay :v. thank you for being here with me this year. i always thank god everyday karena sudah tidak membuat nandini dan opir canggung lagi (wkwk). sejujurnya aku selalu takut hal kyk gini (like new year or birthday), since i dont know wht will happend next, but atleast now i have you (well tidak tau sampai kapan sih, but i hope selagi were healthy to each other, it will last). im sorry if in the past year there were things that i did that broke ur heart (banyak sih kyknya wkwk), i will make it up to u, i promise (eventho u know i hate promises hehe). thank u for always being here with me the past year opier, i will be there for u if u need me to in the next one. thank you for always waiting for me. im proud of every achievement you had last year. i hope 2026 will treat us well. urs truly, ur 911.`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}

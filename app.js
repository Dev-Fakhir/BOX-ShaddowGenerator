    let h = document.getElementById("h");
    let v = document.getElementById("v");
    let blur = document.getElementById("blur");
    let spread = document.getElementById("spread");
    let color = document.getElementById("color");
    let scale = document.getElementById("scale");
    let box = document.getElementById("box");
    let cssCode = document.getElementById("cssCode");

    function updateShadow() {
      let shadow = `${h.value}px ${v.value}px ${blur.value}px ${spread.value}px ${color.value}`;
      let transform = ` scale(${scale.value})`;

      box.style.boxShadow = shadow;
      box.style.transform = transform;

      cssCode.textContent = `box-shadow: ${shadow};\ntransform: ${transform};`;
    }

    function copyCode() {
      navigator.clipboard.writeText(cssCode.textContent);
      alert("CSS Code Copied!");
    }

    [h, v, blur, spread, color, scale].forEach(input => {
      input.addEventListener("input", updateShadow);
    });

    updateShadow();


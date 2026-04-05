(function() {

  const slider = [...document.querySelectorAll(".product__body")];
  const btnNext = document.querySelector("#next")
  const btnBefore = document.querySelector("#before")
  let value;

  btnNext.addEventListener("click", ()=> {
    changePosition(1);
  })

  btnBefore.addEventListener("click", ()=> {
    changePosition(-1);
  })

  const changePosition = (add) => {
    const currentProduct = document.querySelector(".product__body--show").dataset.id;
    value = Number(currentProduct) + add;

    slider[Number(currentProduct) - 1].classList.remove("product__body--show");
    if (value === slider.length + 1 || value === 0) {
      value = value === 0 ? slider.length : 1;
    }


    slider[value - 1].classList.add("product__body--show");
  }

})();
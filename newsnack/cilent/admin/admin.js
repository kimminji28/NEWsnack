fetch("http://localhost:3000/S_PRODUCT/ALL/1")
  .then((resp) => resp.json())
  .then((data) => {
    console.log(data);

    const mom = document.querySelector(".product-table tbody");
    mom.innerHTML = "";

    data.list.forEach((product) => {
      const sun = `
        <tr>
          <td>
            <img src="img/${product.SPRODUCT_NAME}.jpg" 
                 alt="${product.SPRODUCT_NAME}" 
                 width="50" height="50"
                 onerror="this.src='img/noimage.jpg'">
          </td>
          <td>${product.SPRODUCT_NAME}</td>
          <td>${product.SPRODUCT_PRICE}원</td>
          <td>${product.KIND}</td>
        </tr>
      `;
      mom.insertAdjacentHTML("beforeend", sun);
    });
  })
  .catch((err) => console.log(err));

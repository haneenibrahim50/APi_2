(async function getApi() {
    var element = await fetch("https://dummyjson.com/products");
    var item = await element.json();
    var data = item.products;
    var myText = "";
    for (var i = 0; i < data.length; i++) {
        var elements = `
                <div class="col-md-4 mb-4 text-center">
                  <img src="${data[i].images[0]}" style="hight:350px" class='img-fluid'>
                  <h2>${data[i].title}</h2>
                  <h5>${data[i].category}</h5>
                  <h3>${data[i].price}$</h3>

                    </div>
            `;
        myText = myText + elements;
    }
    document.querySelector(".test").innerHTML = myText;


})();
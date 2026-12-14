import "/base.js"
// Generate equipaments
let item_data = {}
fetch("/data/equipments.json")
  .then(response => response.json())
  .then(data => {
    item_data = data
    setup_categories()
  }).catch(error => console.error(error))

function setup_categories(){
    let categories = {}

    for (const [key, value] of Object.entries(item_data.items)) {
      if (!categories[value.category])
        categories[value.category] = []
      categories[value.category].push(key)
    }

    const item_box = document.querySelector("#weapon-box")
    for (const [category, weapons] of Object.entries(categories)) {
      let category_html = `
        <div class="weapon-rows">
          <p class="weapon-title">${item_data.categories[category]}</p>
            <div class="weapon-columns">
      `;

      for (const item of weapons) {
        category_html += `<button class="flat-color" onclick="set_item_info('${item}')">${item_data["items"][item].name}</button>`;
      }

      category_html += "</div></div>";
      item_box.innerHTML += category_html
    }

    console.log(categories)
}

function set_item_info(item_id) {
  const item = item_data.items[item_id]
  const info_header = document.querySelector("#equip-info-section-holder")

  info_header.innerHTML = `<div>
      <span class="text-lines">Info</span>
      <div class="equip-info-section">
          <span>Nome: ${item.name}</span>
          <span>Tamanho: ${item.size ? item_data.sizes[item.size] : "---"}</span>
      </div>
  </div>`;

  const property = item.info.properties
  if (property) document.querySelector("#property-text")["innerText"] = property
}

window["set_item_info"] = set_item_info;

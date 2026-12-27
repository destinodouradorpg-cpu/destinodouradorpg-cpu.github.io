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

  let info_header_elements = `<div>
      <span class="text-lines">Info</span>
      <div class="equip-info-section">
          <span>Nome: ${item.name}</span>
          <span>Tamanho: ${item.size ? item_data.sizes[item.size] : "---"}</span>
      </div>
  </div>`;
  
  switch (item.info.type) {
    case "weapon":
      let damage_types = ""
      const item_damage_types = item.info["damage-type"]

      for (const type of item_damage_types) {
        let type_name = item_data["damage-types"][type]
        if (type_name) damage_types += type_name
        if (type_name && type != item_damage_types[item_damage_types.length -1]) {
          damage_types += ", "
        }
      }

      if (damage_types == "") damage_types = "---"

      info_header_elements += `<div>
        <span class="text_lines">Arma</span>
        <div class="equip-info-section">
          <span>Dano Base: ${item.info["base-damage"]}</span>
          <span>Dano Crítico: ${item.info["crit-damage"]}</span>
          <span>Tipo de Dano: ${damage_types}</span>
        </div>
      </div>`
      break;
    case "armor":
      info_header_elements += `<div>
        <span class="text_lines">Armadura</span>
        <div class="equip-info-section">
          <span>Ocupa: ${item.info["occupies"]}</span>
          <span>Bonus: ${item.info["bonus"]}</span>
        </div>
      </div>`
      break;
    case "shield":
      info_header_elements += `<div>
        <span class="text_lines">Escudo</span>
        <div class="equip-info-section">
          <span>Bloqueio: ${item.info["blocks"]}</span>
        </div>
      </div>`
      break;
    case "tool":
      info_header_elements += `<div>
        <span class="text_lines">Ferramenta</span>
        <div class="equip-info-section">
          <span>Tipo: ${item.info["group"]}</span>
          <span>Função: ${item.info["function"]}</span>
        </div>
      </div>`
      break;
    case "consumable":
      info_header_elements += `<div>
        <span class="text_lines">Consumível</span>
        <div class="equip-info-section">
          <span>Efeito: ${item.info["effect"]}</span>
        </div>
      </div>`
      break;
  }
  
  info_header.innerHTML = info_header_elements

  const property = item.info.properties
  const property_element = document.querySelector("#property-text")
  if (property) property_element["innerText"] = property
  else property_element["innerText"] = "---"
}

window["set_item_info"] = set_item_info;

fetch("data.json")
  .then((response) => response.json())
  .then((data) => {
    data.links.forEach((_link) => {
      const linkInfo = document.createElement("a")

      linkInfo.href = _link.link
      linkInfo.target = "_blank"
      linkInfo.textContent = _link.title

      document.querySelector(".links").appendChild(linkInfo)
    })
  })
  .catch((error) => console.error("Ошибка загрузки JSON:", error))

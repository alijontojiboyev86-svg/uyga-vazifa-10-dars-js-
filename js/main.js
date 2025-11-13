const elBox = document.querySelector(".box");
fetch(`https://jsonplaceholder.typicode.com/users`)
  .then((res) => res.json())
  .then((data) => {
    console.log(data);

    data.forEach((item) => {
      const html = `
        <article>
          <h4>ID: ${item.id}</h4>
          <h4>Title: ${item.title}</h4>
          <h4>Body: ${item.body}</h4>
      </article>
    `;
      elBox.insertAdjacentHTML("beforeend", html);
    });
  })

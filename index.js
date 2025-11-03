async function fetchData() {
    try{
        // Replace the username with your own account name
        const res = await fetch("https://api.github.com/users/simonegarofalo/repos")

        if(!res.ok){
            throw new Error("Could not fetch this resource")
        }

        const data = await res.json();

        const arrayData = data;

            const languageColor = {
                'HTML': '#e34c26',
                'CSS': '#663399',
                'JavaScript': '#f1e05a',
                'TypeScript': '#3178c6',
                'Astro': '#ff5a03'
            };

        const projectList = document.getElementById('project-list');

        arrayData.forEach(array => {
            const language = array.language;
            const color = languageColor[language] || "#999999";
            
            const element = document.createElement("div");
            element.classList.add("card");
            element.innerHTML = `
                <div class="name-wrapper">
                <img class="repository-icon" src="./assets/repository-icon.svg">
                <a href="${array.html_url}" target="_blank"><b>${array.name}</b></a>
                </div>
                <div class="language-wrapper">
                <div class="language-icon" style="background-color:${color}"></div>
                <span>${array.language}</span>
                </div>
                `;
            projectList.appendChild(element);
          });

          console.log(data)
    }
    catch(error){
        console.log("Error:", error);
    }
}

fetchData();
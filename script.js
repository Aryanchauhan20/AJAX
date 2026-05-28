const username = document.getElementById("username");
const suggestion = document.getElementById("suggestion");

username.addEventListener("keyup", () => {

    const xhr = new XMLHttpRequest();

    xhr.open("GET", "users.json", true);

    xhr.onload = function(){

        const users = JSON.parse(this.responseText);

        let output = "";

        users.forEach(user => {

            // Check typed text matches username
            if(user.startsWith(username.value)){

                output += user + "<br>";
            }

        });

        suggestion.innerHTML = output;
    };

    xhr.send();

});

import { Ui } from './ui.module.js';
import { Details } from './details.module.js';
export class Home {

    constructor(){
        const ankor = document.querySelectorAll(".nav-link");
        ankor.forEach((link)=>{
            link.addEventListener("click" , () => {
                this.changeActiveLink(link)
                const category = link.dataset.category;
                this.getGammes(category)
            });
        });

        this.loading = document.querySelector(".loading");
        this.details = document.getElementById("details");
        this.games = document.getElementById("games");
        this.ui = new Ui()
        this.getGammes("mmorpg")

    };
    
    async changeActiveLink(link){
        document.querySelector(".navbar-nav .active").classList.remove("active");
        link.classList.add("active");
        
    } 

    async getGammes(cat){
        this.loading.classList.remove("d-none");
        const option = {
            method : "get",
            headers: {
                'x-rapidapi-key': 'bf438024b1msha6955a00676812fp1bc949jsnbfc2337ec370',
                'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
            }
        };
        const api = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${cat}` , option);
        const response = await api.json();
        this.loading.classList.add("d-none");
        this.ui.displayGames(response);
        document.querySelectorAll(".card").forEach(card => {

            card.addEventListener("click" , ()=>{
                this.details.classList.remove("d-none");
                this.games.classList.add("d-none");
                new Details(card.dataset.id)
            })
        })
    }
}



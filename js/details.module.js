
import { Ui } from './ui.module.js';
export class Details{
    constructor(id){
        document.getElementById("btnclose").addEventListener("click" , ()=>{
            console.log('add');
            document.getElementById("details").classList.add("d-none");
            document.getElementById("games").classList.remove("d-none");
        })

        this.loading = document.querySelector(".loading");
        this.getDetails(id);
    }

    async getDetails(id){
        this.loading.classList.remove("d-none");
        const option = {
            method : "get",
            headers : {
                'x-rapidapi-key': 'bf438024b1msha6955a00676812fp1bc949jsnbfc2337ec370',
                'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
            },
        };
        const api = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}` , option);
        const response = await api.json();
        this.loading.classList.add("d-none");
        new Ui().displayDetails(response);
        
    }
}
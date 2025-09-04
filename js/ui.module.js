
export class Ui{
    constructor(){};

    displayGames(data){

        let gamesBox = ``;
        for (let i = 0; i < data.length; i++) {
            gamesBox += 
            `
            <div class="col-md-4 col-lg-3">
                    <div class="h-100" role=""button>
                        <div data-id="${data[i].id}" class="card bg-transparent text-white h-100">
                            <div class="card-body">
                                <img src="${data[i].thumbnail}" class="card-img-top" alt="...">
                                <div class="d-flex justify-content-between align-items-center mt-3">
                                    <h3 class="h6 small">${data[i].title}</h3>
                                    <button class="badge text-bg-primary p-2 border-0">free</button>
                                </div>
                                <p class="card-text small text-center opacity-50 mb-3">${data[i].short_description.split(" " , 8)}</p>
                            </div>
                            <div class="card-footer d-flex justify-content-between align-items-center">
                                <span class="badge badge-color">${data[i].genre}</span>
                                <span class="badge badge-color">${data[i].platform}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
        document.getElementById("rowData").innerHTML = gamesBox
    }
    
    displayDetails(data){

            const DetailsBox = 
            `
            <div class="col-lg-4 text-white">
                    <div>
                        <img class="w-100" src="${data.thumbnail}" alt="">
                    </div>
                </div>
                <div class="col-lg-8 text-white">
                    <div>
                        <h3>Title: ${data.title}</h3>
                        <h5>Category: <span class="badge text-bg-info" style="font-size: 12px;">${data.genre}</span></h5>
                        <h5>Platform: <span class="badge text-bg-info" style="font-size: 12px;">${data.platform}</span></h5>
                        <h5>Status: <span class="badge text-bg-info" style="font-size: 12px;">${data.status}</span></h5>
                        <p>${data.description}</p>
                        <a type="button" class="btn btn-outline-warning text-capitalize text-white" target="_blank" href="${data.game_url}">Show Games</a>
                    </div>
                </div>
            `;
    
        document.getElementById("detailsContant").innerHTML = DetailsBox;
    }
}
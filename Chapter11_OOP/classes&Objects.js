

class railwayform {
  submit() {
   let card = document.createElement("div")
    card.className = "card"
   
   
   card.innerHTML +=
   `
   <h4 class="card-title text-success"> Form Accepted ✅ </h4>
 
    <p style="padding-left: 10px;">Name : ${this.name} </p>
   <p style="padding-left: 10px;"> Age : ${this.age}  </p> 
    <p style="padding-left: 10px;">PNR : ${this.PNRno} </p>
    <p style="padding-left: 10px;">Train Number : ${this.trainno}</p>
    <p style="padding-left: 10px;"> Seat No : ${this.SeatNo} </p>
     `
    document.getElementById("railaccept").appendChild(card)

  }
  Cancel() {
     let card2 = document.createElement("div")
    card2.className = "card2"
   
   
   card2.innerHTML +=
   `
   <h4 class="card-title text-success"> Form Rejected ❌ </h4>
    <p style="padding-left: 10px;">Name : ${this.name} </p>
   <p style="padding-left: 10px;"> Age : ${this.age}  </p> 
    <p style="padding-left: 10px;">Train Number : ${this.trainno}</p>
    
     `
    document.getElementById("railreject").appendChild(card2)
             
    
  }
  fill(GiveName, age, trainno, PNR ,SeatNo) {
    this.name = GiveName;
    this.age = age;
    this.trainno = trainno;
    this.PNRno = PNR;
    this.SeatNo = SeatNo;
  }
}

let GannuForm1 = new railwayform();
let GannuForm2 = new railwayform();
GannuForm1.fill("Ganesh", 23, 110102, 13156438641 );
GannuForm2.fill("Ganesh", 23, 135441, 13681354441, "S1 / 45");
let PammuForm1 = new railwayform();
let PammuForm2 = new railwayform();
PammuForm1.fill("Pramod", 23, 484511, 465468688454 ,"S4 / 25");
PammuForm2.fill("Pramod", 23, 110132, 465468688454);

// console.log(age)

GannuForm2.submit();
GannuForm1.Cancel();

PammuForm1.submit();
PammuForm2.Cancel();


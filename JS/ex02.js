function res(){
    let din = document.getElementById("compte").value;
    let com = document.getElementById("comensals").value;

    let total = (din/com).toFixed(2);

    document.getElementById("output").innerHTML = `Sou ${com} persones <br><br>`
    document.getElementById("output").innerHTML += `Us ha costat ${din}€ <br><br>`
    document.getElementById("output").innerHTML += `El preu total per persona és: ${total}€` 
    
    console.clear();

    console.log("Diners " + din + "€");
    console.log("Comensals " + com);
    console.log("Total per persona" + total +"€")
}
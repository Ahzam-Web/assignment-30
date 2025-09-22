//answer1
document.write(new Date() + '<br>');

//answer2
var month = new Date().getMonth();
var month_names = ['Janaury', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

document.write(month_names[month] + '<br>');

//answer3
var day = new Date().getDay();
var day_names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

document.write('Today is ' + day_names[day] + '<br>');

//answer4
var day = new Date().getDay();

if(day == 6 || day == 0){
    document.write(`It's Fun Day :)<br>`);
}
else{
    document.write(`No It's not fun day :(<br>`);
}

//answer 5
var date_of_month = new Date().getDate();

if(date_of_month > 15){
    document.write(`Last days of month<br>`);
}
else{
    document.write(`First fifteen days of the month<br>`);
}

//answer 6
var date = new Date();
var milliseconds_since_1970 = date.getTime();
var seconds_since_1970 = Math.round( milliseconds_since_1970 / 1000 );
var minutes_since_1970 = Math.round( seconds_since_1970 / 60);

document.write(`Current Date: ${date}<br>Elapsed milliseconds since January 1, 1970: ${milliseconds_since_1970}<br>Elapsed minutes since January 1, 1970: ${minutes_since_1970}`);

//answer 7
var am_or_pm = Number( new Date().getHours() );

if(am_or_pm >= 12){
    document.write("It's PM<br>");
}
else{
    document.write("It's AM<br>");
}

//answer 8
var laterDate = new Date(2020, 11, 31);
document.write(`Later date: ${laterDate}`);

//answer 9
var start_ramadan = new Date(2025, 2, 2); //2nd March 2025

var diff_ms = new Date() - start_ramadan;
var days_elapsed = Math.floor( diff_ms / (1000 * 60 * 60 * 24) );

document.write(`${days_elapsed} day(s) have passed since 1st Ramadan, 2025<br>`);

//answer 10
var start_2015 = new Date(2015, 0, 1);
var reference_date = new Date(2021, 9, 17);

var diff_ms = reference_date - start_2015;
var seconds_elapsed = Math.floor( diff_ms / (1000) );

document.write(`On reference date ${reference_date}, ${seconds_elapsed} seconds had passed since beginning of 2015<br>`);

//answer 11
var now = new Date();
var hour_earlier = new Date();

hour_earlier.setHours(now.getHours() - 1);

document.write(`Current date: ${now}<br> 1 hour ago, it was ${hour_earlier}`)

//answer 12
var date_100_years_ago = new Date();

date_100_years_ago.setFullYear( date_100_years_ago.getFullYear() - 100 );

alert(date_100_years_ago);

//answer 13
var age = Number( prompt("Enter your age") );
while(age == undefined || age == null || isNaN(age) || age <= 0){
    age = Number( prompt("Enter your age") );
}

var birth_year = new Date();
birth_year.setFullYear( birth_year.getFullYear() - age );

document.write(`Your age is ${age}<br>Your birth year is ${birth_year.getFullYear()}`)


//answer 14
var current_month = new Date().getMonth();
var month_names = ['Janaury', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

var customer_name = prompt("Enter your name");
while(customer_name == undefined || customer_name == null || customer_name == ''){
    customer_name = prompt("Enter your name");
}

var num_units = 308;
var charges_per_unit = 18.76;

var surcharge = 420;

var net_amount_payable = charges_per_unit * num_units;
var gross_amount_payable = net_amount_payable + surcharge;

document.write(`<h1>K-Electric Bill</h1><br><br>`);

document.write(`Customer Name: <strong>${customer_name}</strong><br>`);
document.write(`Month: <strong>${month_names[current_month]}</strong><br>`);
document.write(`Number of units: <strong>${num_units}</strong><br>`);
document.write(`Charges per unit: <strong>${charges_per_unit}</strong><br>`);

document.write(`<br>`);

document.write(`Net Amount Payable (within Due Date): <strong>${net_amount_payable.toFixed(2)}</strong><br>`);
document.write(`Late payment surcharge: <strong>${surcharge}</strong><br>`);
document.write(`Net Amount Payable (after Due Date): <strong>${net_amount_payable.toFixed(2)}</strong><br>`);

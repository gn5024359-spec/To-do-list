var data1 = [];
var val = "a";
var temp = 0;
var ii = 0;
var jj = 0;

function g1(){
var req = new XMLHttpRequest();
req.open("GET","https://jsonplaceholder.typicode.com/todos",true);
req.onreadystatechange = function(){
if(req.readyState == 4){
if(req.status == 200){
data1 = JSON.parse(req.responseText);
h1();
}else{
}
}else{
}
};
req.send();
}

function f1(x){
val = x;
h1();
}

function c1(v){
for(ii = 0; ii < data1.length; ii = ii + 1){
if(data1[ii].id == v){
if(data1[ii].completed == true){
data1[ii].completed = false;
}else{
data1[ii].completed = true;
}
}else{
}
}
h1();
}

function h1(){
var s1 = "";
s1 = s1 + "<table>";
s1 = s1 + "<thead><tr>";
s1 = s1 + "<th>ID</th>";
s1 = s1 + "<th>User</th>";
s1 = s1 + "<th>Task</th>";
s1 = s1 + "<th>Status</th>";
s1 = s1 + "<th>Action</th>";
s1 = s1 + "</tr></thead>";
s1 = s1 + "<tbody>";

for(jj = 0; jj < data1.length; jj = jj + 1){

temp = 0;

if(val == "a"){
temp = 1;
}else{
if(val == "b"){
if(data1[jj].completed == true){
temp = 1;
}else{
temp = 0;
}
}else{
if(val == "c"){
if(data1[jj].completed == false){
temp = 1;
}else{
temp = 0;
}
}else{
temp = 0;
}
}
}

if(temp == 1){

var cl1 = "";
var st1 = "";

if(data1[jj].completed == true){
cl1 = "yes";
st1 = "Completed";
}else{
cl1 = "noo";
st1 = "Pending";
}

s1 = s1 + "<tr class='"+cl1+"'>";
s1 = s1 + "<td>"+data1[jj].id+"</td>";
s1 = s1 + "<td>"+data1[jj].userId+"</td>";
s1 = s1 + "<td>"+data1[jj].title+"</td>";
s1 = s1 + "<td>"+st1+"</td>";
s1 = s1 + "<td><button onclick='c1("+data1[jj].id+")'>Toggle</button></td>";
s1 = s1 + "</tr>";

}else{
}
}

s1 = s1 + "</tbody></table>";
document.getElementById("box1").innerHTML = s1;
}

g1();

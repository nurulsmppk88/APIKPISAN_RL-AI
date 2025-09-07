function ExecuteScript(strId)
{
  switch (strId)
  {
      case "67LVPDioa1l":
        Script1();
        break;
      case "6OTRontj2MW":
        Script2();
        break;
      case "62oDtawDMBm":
        Script3();
        break;
  }
}

function Script1()
{
  var currentDate = new Date()
var day = currentDate.getDate()
var month = currentDate.getMonth() + 1
var year = currentDate.getFullYear();
var player = GetPlayer();
var newName = day + "/" + month + "/" +year
player.SetVar("DateValue", newName);
}

function Script2()
{
  var currentDate = new Date()
var day = currentDate.getDate()
var month = currentDate.getMonth() + 1
var year = currentDate.getFullYear();
var player = GetPlayer();
var newName = day + "/" + month + "/" +year
player.SetVar("DateValue", newName);
}

function Script3()
{
  window.print(); 
}


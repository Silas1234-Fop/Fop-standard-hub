from flask import Flask

app = Flask(__name__)

@app.route("/")
def home():
    return """
<!DOCTYPE html>
<html>
<head>
<title>Food Standard Hub</title>

<style>

body{
font-family: Arial, sans-serif;
background: linear-gradient(to right,#1d976c,#93f9b9);
text-align:center;
color:white;
padding:50px;
}

h1{
font-size:60px;
}

p{
font-size:20px;
}

.box{
background:white;
color:black;
padding:30px;
border-radius:10px;
width:60%;
margin:auto;
}

button{
padding:15px;
font-size:18px;
background:#1d976c;
color:white;
border:none;
border-radius:5px;
cursor:pointer;
}

button:hover{
background:#159957;
}

</style>
</head>

<body>

<h1>Food Standard Hub</h1>

<p>Learning Food Safety and Food Standards</p>

<div class="box">

<h2>About</h2>

<p>
Food Standard Hub is an educational platform created by <b>Silas Muneza</b>.
</p>

<p>
Location: Musanze District, Nkotsi Sector, Rwanda.
</p>

<p>
This platform teaches food safety, GMP, and food processing through YouTube videos.
</p>

<br>

<a href="https://youtube.com" target="_blank">
<button>Watch Lessons on YouTube</button>
</a>

</div>

</body>
</html>
"""

if __name__ == "__main__":
    app.run(debug=True)
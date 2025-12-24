const retorno = `<div id="status_box" class="container_status">
					<div class="left_cont">
						<img style="background-color: lightblue;" src="" alt="" width="70%" height="80%">


					</div><!--left_cont-->
					<div class="right_cont">
						<h2>Status atividades:</h2>
						<div id="container_habilidades">

						</div><!--#container_habilidades-->
					</div><!--right-cont-->
				</div><!--container_status-->`;

const tmp = document.createElement("div");
const quadro = document.querySelector(".quadro_opcoes");

function mostraStatus(){
tmp.innerHTML = retorno
quadro.appendChild(tmp.firstChild)
}

function removeStatus(){
    quadro.remove
}



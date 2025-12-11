let bmiResut = document.querySelector('.js-bmi');
let conclusions = document.querySelector('.js-conclusion');

function bmi() {

  let age = document.querySelector('.js-age');
  let height = Number(document.querySelector('.js-height').value);
  let weight = Number(document.querySelector('.js-weight').value);

  let bmi;
  let conclusion;

  bmi = weight / ((height / 100) ** 2);

  if (bmi <= 18.5) {
    conclusion = 'Underweight';
  } 
  else if (bmi > 18.5 && bmi <= 24.9) {
    conclusion = 'Normal weight';
  }
  else if (bmi > 25 && bmi <= 29.9) {
    conclusion = 'Overweight';
  }
  else if (bmi > 30 && bmi <= 34.9) {
    conclusion = 'Obese';
  }
  else {
    conclusion = 'Extremely obese';
  }


  localStorage.setItem('bmi', JSON.stringify(bmi));
  localStorage.setItem('conclusions', JSON.stringify(conclusion));

  bmiResut.innerHTML = bmi.toFixed(2);
  conclusions.innerHTML = conclusion;
}

document.querySelector('.calculate')
  .addEventListener('click', bmi);

window.addEventListener('load', function () {

  let savedBmi = JSON.parse(localStorage.getItem('bmi'));
  let savedConclusion = JSON.parse(localStorage.getItem('conclusions'));

  if (savedBmi && savedConclusion) {
    bmiResut.innerHTML = Number(savedBmi).toFixed(2);
    conclusions.innerHTML = savedConclusion;
  }

});





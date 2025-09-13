$(".tick").hide();
$(".c1").addClass("Selected");
$(".Selected .tick").show();

$(".cards").on(


    {click: function () {

      if (!$(this).hasClass("Selected"))
      {
          $(".tick").hide();
          $(".cards").removeClass("Selected");
          $(this).addClass("Selected");
          $(".Selected .tick").show();
      }

  }
});



document.querySelector(".next").addEventListener("click",Anim);

function Anim()
{
    var pointr = this;
    this.classList.add("ON");

    setTimeout( function () { pointr.classList.remove("ON") }, 100);
}

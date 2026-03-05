class PaymentGateway {

  constructor(options){
    this.options = options;
  }

  open(){

    /* overlay background */
    const overlay = document.createElement("div");

    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.background = "rgba(0,0,0,0.6)";
    overlay.style.zIndex = "9999";

    /* iframe */
    const iframe = document.createElement("iframe");

    iframe.src = "http://localhost:3001";

    iframe.style.width = "400px";
    iframe.style.height = "500px";
    iframe.style.border = "none";
    iframe.style.position = "absolute";
    iframe.style.top = "50%";
    iframe.style.left = "50%";
    iframe.style.transform = "translate(-50%,-50%)";
    iframe.style.background = "white";
    iframe.style.borderRadius = "10px";

    overlay.appendChild(iframe);

    /* close on background click */
    overlay.onclick = () => {
      document.body.removeChild(overlay);
    };

    document.body.appendChild(overlay);
  }
}

/* expose globally */
window.PaymentGateway = PaymentGateway;
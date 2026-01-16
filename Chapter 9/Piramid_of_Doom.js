// CallBack Function
function loadscript(src, callback) {
  let script = document.createElement("script");
  script.src = src;

  script.onload = () => {
    console.log(" Image Loaded " + src);
    if (typeof callback === "function") {
      callback(src);
    }
  };

  script.onerror = () => {
    console.log("Error occuren loading iMage" + src);
  };
  document.body.appendChild(script);
  // script.textContent = " Gannu Rathod ";
}

const addImage = (src) => {
  let img = document.createElement("img");
  document.body.appendChild(img);
  img.setAttribute("class", "full-img");
  img.src =
    "https://images.pexels.com/photos/12152940/pexels-photo-12152940.jpeg";
  img.alt = "Dodge Challenger";

  img.onload = () => {
    console.log("image Loaded Succesful", src);
  };

  img.onerror = () => {
    console.log("Error Occured on Load Image ", src);
  };
};

function goodmorning(error, src) {
  if (error) {
    console.log(error);
    sendemmergancyMsgToceo();
    return;
  }
  console.log("Hello Goodmorning ", src);
}

loadscript(
  "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",
  function goodmorning(error, src) {
    if (error) {
      console.log(error);
      sendemmergancyMsgToceo();
      return;
    }
    loadscript(
      "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",
      function goodmorning(error, src) {
        if (error) {
          console.log(error);
          sendemmergancyMsgToceo();
          return;
        }
        loadscript(
          "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",
          function goodmorning(error, src) {
            if (error) {
              console.log(error);
              sendemmergancyMsgToceo();
              return;
            }
            loadscript(
              "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",
              function goodmorning(error, src) {
                if (error) {
                  console.log(error);
                  sendemmergancyMsgToceo();
                  return;
                }
                loadscript(
                  "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",
                  function goodmorning(error, src) {
                    if (error) {
                      console.log(error);
                      sendemmergancyMsgToceo();
                      return;
                    }
                    loadscript(
                      "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",
                      function goodmorning(error, src) {
                        if (error) {
                          console.log(error);
                          sendemmergancyMsgToceo();
                          return;
                        }
                        loadscript(
                          "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",
                          function goodmorning(error, src) {
                            if (error) {
                              console.log(error);
                              sendemmergancyMsgToceo();
                              return;
                            }
                            loadscript(
                              "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",
                              function goodmorning(error, src) {}
                            );
                          }
                        );
                      }
                    );
                  }
                );
              }
            );
          }
        );
      }
    );
  }
);

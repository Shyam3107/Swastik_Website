//jshint esversion:6
import React from "react";

function HeadContent(prop){
  return (
    <React.Fragment>
    <header>
    <p>{prop.page}</p>
    <p className="quote">"{prop.quote}"</p>
    </header>
    </React.Fragment>

  )
}
export default HeadContent;

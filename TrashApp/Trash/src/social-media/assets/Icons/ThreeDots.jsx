import * as React from "react";
import Svg, { Circle } from "react-native-svg";

const ThreeDots = (props) => (
  <Svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={24} height={24} fill="none" {...props}>
    <Circle cx="5" cy="12" r="1.5" fill="lightgrey" />
    <Circle cx="12" cy="12" r="1.5" fill="lightgrey" />
    <Circle cx="19" cy="12" r="1.5" fill="lightgrey" />
  </Svg>
);

export default ThreeDots;

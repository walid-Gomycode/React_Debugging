import React from "react";
import { Flex, Rate } from "antd";
const desc = ["terrible", "bad", "normal", "good", "wonderful"];
const Rating = ({ searchRate, setSearchRate, rate, isRating }) => {
  return isRating ? (
    // isRating = true ==> display stars for rating readonly
    <Flex gap="middle" vertical className="">
      <Rate value={rate} disabled />     
    </Flex>
  ) : (
    //  isRating = false ==> interactive stars for filtering by rate
    <Flex gap="middle" vertical>
      <Rate tooltips={desc} value={searchRate} onChange={setSearchRate} />
    </Flex>
  );
};
export default Rating;

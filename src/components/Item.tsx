import { memo } from "react";

type ItemProps = {
  name: string;
  testFunction: () => void;
};

const Item = (props: ItemProps) => {
  return (
    <li>
      {props.name} <button onClick={props.testFunction}>Test</button>
    </li>
  );
};

export default memo(Item);

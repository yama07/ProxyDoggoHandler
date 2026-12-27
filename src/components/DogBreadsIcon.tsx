import { Icon } from "@mui/material";

import type { DogIconId } from "#shared/icon/dogIcon.ts";
import type { IconStyleId } from "#shared/icon/iconStyle.ts";

const getIconPath = (iconId: DogIconId, style: IconStyleId): string =>
  `/tray-icons/dog-breads/${style}/${iconId}@3x.png`;

type Props = {
  iconId: DogIconId;
  style: IconStyleId;
};

const DogBreadsIcon: React.FC<Props> = ({ iconId, style }) => {
  const path = getIconPath(iconId, style);

  return (
    <Icon sx={{ display: "flex" }}>
      <img src={path} alt={iconId} draggable={false} height="inherit" width="inherit" />
    </Icon>
  );
};

export default DogBreadsIcon;

interface GalleryListPropsBase {
  size?: number;
  h2?: string;
  h4?: string;
  label?: string;
  showLabel?: boolean;
  linkLabel?: boolean | string;
  max?: number;
  maxWhenSearch?: number;
  step?: number;
  autoDisable?: boolean;
  tags?: string | string[];
  character?: string;
  list?: ImageType[];
  hide?: boolean;
  hideWhenDefault?: boolean;
  hideWhenFilter?: boolean;
  hideWhenEmpty?: boolean;
  notYearList?: boolean;
  visibleYear?: boolean;
  visibleMonth?: boolean;
}

type YearListType = { year: number; value?: string; label?: string; count: number };

interface GalleryItemObjectType extends GalleryListPropsBase {
  name: string;
  type?: string;
  match?: string | RegExp;
  format?: GroupFormat;
  description?: string;
}

type GalleryItemType = GalleryItemObjectType;

type GalleryItemsType = GalleryItemType | GalleryItemType[];

interface sortObjectType {
  key: string;
  order: "asc" | "desc";
}

interface GalleryObjectType {
  items: GalleryItemObjectType[];
  filteredGroups: GalleryItemObjectType[];
  filteredYearGroups: GalleryItemObjectType[];
  images: ImageType[];
}

interface GalleryBodyOptions extends SearchAreaOptionsProps {
  showInPageMenu?: boolean;
  showGalleryHeader?: boolean;
  showGalleryLabel?: boolean;
  showCount?: boolean;
  hideWhenEmpty?: boolean;
}

interface GalleryObjectProps extends GalleryBodyOptions {
  items: GalleryItemObjectType[];
}

interface GalleryObjectConvertProps extends GalleryListPropsBase, SearchAreaOptionsProps {
  items?: GalleryItemsType;
}

type MonthSearchModeType = "event" | "tag" | "time";

interface GalleryItemVisibleProps {
  visibleCreationTime?: boolean;
  visibleLikeCount?: boolean;
  visibleYear?: boolean;
  visibleMonth?: boolean;
  visibleTitle?: boolean;
}
interface GalleryTotalProps {
  totalCreationTime?: boolean;
  totalLikeCount?: boolean;
  totalCount?: boolean;
}

interface GalleryObjectType {
  items: GalleryItemObjectType[];
  filteredGroups: GalleryItemObjectType[];
  filteredYearGroups: GalleryItemObjectType[];
  images: ImageType[];
}

interface GalleryPageOptions {
  showInPageMenu?: boolean;
  inPageMenuStyle?: React.CSSProperties;
  showGalleryHeader?: boolean;
  showGalleryLabel?: boolean;
  hideWhenEmpty?: boolean;
  windowSize?: [number, number];
  windowScroll?: [number, number];
}

interface GalleryBodyOptions
  extends GalleryPageOptions, SearchAreaOptionsProps, GalleryItemVisibleProps, GalleryTotalProps {
  showCount?: boolean;
  h2?: string;
  h4?: string;
}

interface GalleryObjectProps extends GalleryBodyOptions {
  items: GalleryItemObjectType[];
}

interface GalleryObjectConvertProps extends GalleryListPropsBase, GalleryPageOptions, SearchAreaOptionsProps {
  items?: GalleryItemsType;
}

type MonthSearchModeType = "event" | "tag" | "time";

import { useImageState } from "~/components/state/ImageState";
import { GalleryObject } from "./GalleryPage";
import { MeeLinks } from "./LinksPage";
import React, { useEffect, useMemo, useState } from "react";
import { findMee } from "~/data/find/findMee";
import {
  KeyValueEditable,
  KeyValueEditButton,
  KeyValueRenderProps,
} from "~/components/state/KeyValueDBState";
import {
  CharacterListContext,
  CharacterListLabelContainer,
} from "./CharacterPage";
import { useCharacters } from "~/components/state/CharacterState";
import { FormLink } from "~/routes/contact";

const LinksStyle: React.CSSProperties = {
  minHeight: "3em",
};
export const WorksPage = React.memo(function WorksPage() {
  return (
    <div className="worksPage">
      <div className="color-main en-title-font">
        <h2 translate="no">WORKS</h2>
        <h4>おしごとページ</h4>
      </div>
      <FormLink />
      <div className="status">
        <h2 className="color-main en-title-font">
          <span translate="no">Status</span>
          <KeyValueEditButton
            editEnvKey="VITE_KVDB_KEY_WORKS_STATUS"
            editType="textarea"
          />
        </h2>
        <KeyValueRenderProps
          editEnvKey="VITE_KVDB_KEY_WORKS_STATUS"
          editType="textarea"
        />
      </div>
      <MeeLinks
        title="Request"
        category="request"
        ignoreTag="no-works"
        className="linkPage"
        banner
        linkStyle={LinksStyle}
        titleLinkTo
      />
      <WorksGallery />
      <WorksCharacters />
      <div className="price">
        <h2 className="color-main en-title-font">
          <span translate="no">Price</span>
          <KeyValueEditButton
            editEnvKey="VITE_KVDB_KEY_WORKS_PRICE"
            editType="textarea"
          />
        </h2>
        <KeyValueRenderProps
          editEnvKey="VITE_KVDB_KEY_WORKS_PRICE"
          editType="textarea"
        />
      </div>
      <FormLink />
    </div>
  );
});

function WorksGallery() {
  const { images, galleryAlbums } = useImageState();
  const galleryResults = useMemo(() => {
    if (images) {
      return findMee(images, {
        where: {
          OR: [{ album: "works" }, { tags: { some: ["commission", "prize"] } }],
        },
      });
    } else return [];
  }, [images]);
  const gallery3D = useMemo(() => {
    if (galleryAlbums) {
      return galleryAlbums.find((v) => v.name === "3D") || null;
    } else return null;
  }, [galleryAlbums]);
  const groups = useMemo(() => {
    const list: GalleryItemObjectType[] = [
      {
        name: "Results",
        list: galleryResults,
        linkLabel: "/gallery?q=tags%3Acommission%2Cprize+OR+album%3Aworks",
      },
    ];
    if (gallery3D) {
      list.push({ ...gallery3D, label: "3D Sample" });
    }
    return list;
  }, [galleryResults, gallery3D]);
  return (
    <div className="gallery">
      <h2 className="color-main en-title-font" translate="no">
        Gallery
      </h2>
      <GalleryObject
        items={groups}
        showInPageMenu={false}
        showGalleryHeader={false}
      />
    </div>
  );
}

function WorksCharacters() {
  const { characters } = useCharacters();
  const worksCharacters = useMemo(() => {
    return findMee(characters, { where: { tags: { contains: "design" } } });
  }, [characters]);
  return (
    <CharacterListLabelContainer label={"キャラクターデザイン"}>
      <CharacterListContext characters={worksCharacters} />
    </CharacterListLabelContainer>
  );
}

import type { Schema, Struct } from '@strapi/strapi';

export interface AboutAbout extends Struct.ComponentSchema {
  collectionName: 'components_about_abouts';
  info: {
    displayName: 'About';
  };
  attributes: {
    AboutContent: Schema.Attribute.Blocks;
    Aboutdst: Schema.Attribute.BigInteger;
    Aboutdstdiameter: Schema.Attribute.BigInteger;
    AboutImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    Title: Schema.Attribute.String;
  };
}

export interface ArticleArticle extends Struct.ComponentSchema {
  collectionName: 'components_article_articles';
  info: {
    displayName: 'Article';
  };
  attributes: {
    Content: Schema.Attribute.Blocks;
    SubContent: Schema.Attribute.Blocks;
    Title: Schema.Attribute.String;
  };
}

export interface GalleryGallery extends Struct.ComponentSchema {
  collectionName: 'components_gallery_galleries';
  info: {
    displayName: 'Gallery';
  };
  attributes: {
    Images: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface HomeHome extends Struct.ComponentSchema {
  collectionName: 'components_home_homes';
  info: {
    displayName: 'Home';
  };
  attributes: {
    SubTitle: Schema.Attribute.Blocks;
    Title: Schema.Attribute.String;
  };
}

export interface IsroAchievementsIsroAchievements
  extends Struct.ComponentSchema {
  collectionName: 'components_isro_achievements_isro_achievements';
  info: {
    displayName: 'ISROAchievements';
  };
  attributes: {
    AchievementsHeader: Schema.Attribute.String;
    AchievementsLists: Schema.Attribute.Blocks;
    AchievementsStatus: Schema.Attribute.String;
    AchievementsSubContent: Schema.Attribute.Blocks;
    Subcontent: Schema.Attribute.Blocks;
    Title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'about.about': AboutAbout;
      'article.article': ArticleArticle;
      'gallery.gallery': GalleryGallery;
      'home.home': HomeHome;
      'isro-achievements.isro-achievements': IsroAchievementsIsroAchievements;
    }
  }
}

import React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { useI18next } from 'gatsby-plugin-react-i18next';
import Layout from '../../../components/layout';
import LocalizedLink from '../../../components/localized-link';

const lyrics = `【A】
 君の瞳　映る群青　　忘れた方がいい　わかってる、いつも
 善福寺川　桜の花が　　散って、ドレス着た君を彩り、綺麗ね

【B】
 洪水の夜に流された

【サビ】
 君との思い出は Eternal Blue　　大空の彼方まで　消えないアーカイブ

【A】
 君に振られて　泣いたあの日は　　なみすけ人形を抱いて眠れぬ、夜さ

【B】
 コリオリの力で壊れた

【サビ】
 君との思い出は Eternal Blue　　冷たい8月の夜　濡れた中央線
 地元に帰る前　YAMAちゃんに行こう　　大空の彼方まで　消えないアーカイブ

【サビ／ギターソロ】

【サビ】
 ひとときの輝きは Eternal Blue　　いつもの街角で　君を探す
 子供も出来たけど　たまには寂しい　　そういう日はぐんまちゃん抱いて眠る`;

const EternalBlueSongPage: React.FC = () => {
  const { language } = useI18next();
  const isEnglish = language === 'en';

  return (
    <Layout>
      <Typography variant="h1" gutterBottom sx={{ color: '#66ff66' }}>
        Eternal Blue
      </Typography>
      <Typography>
        {isEnglish ? 'Chiyoji and The Second Waltz' : 'ちよじ、セカンドワルツ'}
      </Typography>
      <Box component="section" aria-labelledby="lyrics" mt={4}>
        <Typography id="lyrics" variant="h2" gutterBottom sx={{ scrollMarginTop: 96 }}>
          {isEnglish ? 'Lyrics (Japanese)' : '歌詞'}
        </Typography>
        <Paper elevation={1} sx={{ p: { xs: 2, sm: 3 }, backgroundColor: '#121212' }}>
          <Typography component="pre" lang="ja" sx={{ m: 0, fontFamily: 'inherit', fontSize: 'inherit', lineHeight: 1.9, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
            {lyrics}
          </Typography>
        </Paper>
      </Box>
      <Box mt={4}>
        <LocalizedLink to="/music">{isEnglish ? '← Back to Music' : '← 楽曲紹介ページに戻る'}</LocalizedLink>
      </Box>
    </Layout>
  );
};

export default EternalBlueSongPage;

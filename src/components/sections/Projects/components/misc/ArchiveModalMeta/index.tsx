import { memo, useMemo, useState } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-jsx";
import { IconArrowBottom01, IconCopy, IconCheck } from "@/components/common/svg";
import { copyToClipboard } from "@/utils/commonUtils";
import * as S from "./style";

interface HeadProps {
  name: string;
  description: string;
  tags: string[];
}

// 컴포넌트 아카이브 데모 모달 상단: 실제 컴포넌트명 + 설명 + 특징 태그
export const ArchiveModalHead = memo(
  ({ name, description, tags }: HeadProps) => (
    <S.Head>
      <S.Name>{name}</S.Name>
      <S.Desc>{description}</S.Desc>
      <S.TagList>
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </S.TagList>
    </S.Head>
  ),
);

interface ViewCodeProps {
  code: string;
}

// 컴포넌트 아카이브 데모 모달 하단: 핵심 코드 토글
export const ViewCodeSection = ({ code }: ViewCodeProps) => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const highlighted = useMemo(
    () => Prism.highlight(code, Prism.languages.jsx!, "jsx"),
    [code],
  );

  const handleCopy = async () => {
    await copyToClipboard(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <S.ViewCodeWrap>
      <S.ViewCodeToggle
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? "HIDE CODE" : "VIEW CODE"}
        <IconArrowBottom01 />
      </S.ViewCodeToggle>
      {open && (
        <S.CodeBlock>
          <S.CopyButton type="button" onClick={handleCopy} aria-label="코드 복사">
            {copied ? <IconCheck /> : <IconCopy />}
          </S.CopyButton>
          <pre>
            {/* code는 고정된 데모 코드 스니펫이라 XSS 위험 없이 Prism 하이라이트 마크업을 그대로 렌더 */}
            <code dangerouslySetInnerHTML={{ __html: highlighted }} />
          </pre>
        </S.CodeBlock>
      )}
    </S.ViewCodeWrap>
  );
};

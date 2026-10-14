import { memo, useRef } from "react";
import { classNameBind } from "@/utils/commonUtils";
import Button from "@/components/common/Button";
import { IconSearch } from "@/components/common/svg";
import * as S from "./style";

interface IProps {
  value: string;
  placeholder?: string;
  maxLength?: number;
  className?: string;
  onChange?: (value: string) => void;
  /** 검색 버튼 클릭 (없으면 인풋에 포커스) */
  onSearch?: (value: string) => void;
}

/** 검색창: 입력값이 있으면 지우기 버튼 노출 */
const SearchInput = ({
  value,
  placeholder = "",
  maxLength,
  className,
  onChange,
  onSearch,
}: IProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <S.SearchInput className={classNameBind(["search-input", className || ""])}>
      <span className="input-wrapper">
        <input
          ref={inputRef}
          type="text"
          value={value}
          placeholder={placeholder}
          autoComplete="off"
          lang="ko"
          {...(maxLength !== undefined && { maxLength })}
          onChange={(e) => onChange?.(e.target.value)}
        />
        {value && (
          <Button
            className="btn-clear"
            label="텍스트 삭제"
            onClick={() => {
              onChange?.("");
              inputRef.current?.focus();
            }}
          >
            <span className="inner" />
          </Button>
        )}
      </span>
      <Button
        className="btn-search"
        label="텍스트 검색"
        icon={<IconSearch />}
        onClick={() => {
          if (onSearch) onSearch(value);
          else inputRef.current?.focus();
        }}
      />
    </S.SearchInput>
  );
};

export default memo(SearchInput);

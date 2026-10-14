import { memo, useEffect } from "react";
import Button from "@/components/common/Button";
import Radio from "@/components/common/Radio";
import { IconCheck } from "@/components/common/svg";
import { ProjectSortOption } from "@/data/types";
import * as S from "./style";

interface IProps {
  isOpen: boolean;
  options: ProjectSortOption[];
  /** 옵션 선택 시 바로 적용 (checked가 갱신된 옵션 전달) */
  onSubmit?: (options: ProjectSortOption[]) => void;
  onClose?: () => void;
}

/**
 * 정렬 바텀시트
 * - 가장 가까운 position 지정 조상 기준으로 깔림 (DesignerTemplate이 relative)
 */
const SortingModal = ({ isOpen, options, onSubmit, onClose }: IProps) => {
  // ESC 닫기 - 바깥 모달(아카이브 Modal)의 document ESC 리스너까지 닫히지 않도록
  // window 캡처 단계에서 먼저 받아 전파를 끊음
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      onClose?.();
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const onChangeRadio = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSubmit?.(
      options.map((v) => ({ ...v, checked: v.value === e.target.value })),
    );
  };

  return (
    <S.SortingModal className="sorting-modal">
      <div className="dim" onClick={onClose} aria-hidden="true" />
      <div className="sheet" role="dialog" aria-modal="true" aria-label="정렬">
        <Button
          className="modal-edge-close-btn"
          label="모달 닫기"
          {...(onClose && { onClick: onClose })}
        />
        <div className="content">
          <ul className="opt-single">
            {options.map((v) => (
              <li key={v.value} className={v.checked ? "active" : ""}>
                <Radio
                  name="opt-single"
                  checked={v.checked}
                  label={v.text}
                  value={v.value}
                  onChange={onChangeRadio}
                />
                {v.checked && <IconCheck className="icon-check" />}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </S.SortingModal>
  );
};

export default memo(SortingModal);

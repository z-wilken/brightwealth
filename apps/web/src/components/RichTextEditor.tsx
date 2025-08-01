
"use client";

import { Plate } from '@udecode/plate-common';
import { createReactPlugin } from '@udecode/plate-react';
import { createHistoryPlugin } from 'slate-history';
import { createParagraphPlugin, ELEMENT_PARAGRAPH } from '@udecode/plate-paragraph';
import { createBoldPlugin, MARK_BOLD } from '@udecode/plate-basic-marks';
import { createItalicPlugin, MARK_ITALIC } from '@udecode/plate-basic-marks';
import { createUnderlinePlugin, MARK_UNDERLINE } from '@udecode/plate-basic-marks';
import { usePlateEditor, PlateContent } from '@udecode/plate-common';
import { MarkToolbarButton } from '@udecode/plate-ui';
import { FloatingToolbar, FloatingToolbarButtons } from '@udecode/plate-ui';

const plugins = [
  createReactPlugin(),
  createHistoryPlugin(),
  createParagraphPlugin(),
  createBoldPlugin(),
  createItalicPlugin(),
  createUnderlinePlugin(),
];

const initialValue = [
  {
    type: ELEMENT_PARAGRAPH,
    children: [{ text: '' }],
  },
];

export const RichTextEditor = () => {
  const editor = usePlateEditor({ plugins, initialValue });

  return (
    <Plate editor={editor}>
      <PlateContent />
      <FloatingToolbar>
        <FloatingToolbarButtons>
          <MarkToolbarButton type={MARK_BOLD} />
          <MarkToolbarButton type={MARK_ITALIC} />
          <MarkToolbarButton type={MARK_UNDERLINE} />
        </FloatingToolbarButtons>
      </FloatingToolbar>
    </Plate>
  );
};

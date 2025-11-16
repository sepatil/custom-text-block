import { useBlockProps, RichText } from "@wordpress/block-editor";

export default function save({ attributes }) {
	const { content, textColor, fontSize } = attributes;

	return (
		<RichText.Content
			{...useBlockProps.save({
				style: { color: textColor, fontSize: fontSize + "px" },
			})}
			tagName="p"
			value={content}
		/>
	);
}

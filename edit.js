import {
	useBlockProps,
	RichText,
	InspectorControls,
	PanelColorSettings,
} from "@wordpress/block-editor";
import { PanelBody, RangeControl } from "@wordpress/components";

export default function Edit({ attributes, setAttributes }) {
	const { content, textColor, fontSize } = attributes;
	const blockProps = useBlockProps({
		style: { color: textColor, fontSize: fontSize + "px" },
	});

	return (
		<>
			{/* Sidebar Controls */}
			<InspectorControls>
				<PanelBody title="Text Settings">
					<RangeControl
						label="Font Size"
						value={fontSize}
						onChange={(value) => setAttributes({ fontSize: value })}
						min={10}
						max={60}
					/>
				</PanelBody>

				<PanelColorSettings
					title="Color Settings"
					colorSettings={[
						{
							value: textColor,
							onChange: (color) => setAttributes({ textColor: color }),
							label: "Text Color",
						},
					]}
				/>
			</InspectorControls>

			{/* Editable Text */}
			<RichText
				{...blockProps}
				tagName="p"
				value={content}
				onChange={(val) => setAttributes({ content: val })}
				placeholder="Type your text here..."
			/>
		</>
	);
}

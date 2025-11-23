import { StyleSheet, Text, View } from 'react-native';
import React, { useRef } from 'react';
import { actions, RichEditor, RichToolbar } from 'react-native-pell-rich-editor';
import theme from '../constants/theme';

const TextEditor = ({ onChange }) => {
  const editorRef = useRef(null);  // Create a ref for the RichEditor

  return (
    <View style={{ minHeight: 285 }}>
      <RichToolbar
        getEditor={() => editorRef.current}  // Link the toolbar to the editor
        actions={[
          actions.setBold,
          actions.setItalic,
          actions.insertOrderedList,
          actions.setStrikethrough,
          actions.removeFormat,
          actions.alignLeft,
          actions.alignCenter,
          actions.alignRight,
          actions.blockquote,
          actions.code,
          actions.line,
          actions.heading1,
          actions.heading4,
        ]}
        iconMap={{
          [actions.heading1]: ({ tintColor }) => <Text style={{ color: tintColor }}>H1</Text>,
          [actions.heading4]: ({ tintColor }) => <Text style={{ color: tintColor }}>H4</Text>,
        }}
        style={styles.richBar}
        flatContainerStyle={styles.flatStyle}
        selectedIconTint={theme.colors.primaryDark}
        disabled={false}
      />
      <RichEditor
        ref={editorRef}  // Assign the ref to the RichEditor
        containerStyle={styles.rich}
        editorStyle={styles.contentStyle}
        placeholder={"What's on your Mind?"}
        onChange={onChange}
      />
    </View>
  );
};

export default TextEditor;

const styles = StyleSheet.create({
  richBar: {
    borderTopRightRadius: theme.radius.xl,
    borderTopLeftRadius: theme.radius.xl,
    // borderBottomLeftRadius: theme.radius.xl,
    // borderBottomRightRadius:theme.radius.xl
    //backgroundColor: theme.colors.Gray,
  },

  /* Content Box Styling*/
  rich:{
    minHeight:240,
    flex: 1,
    borderWidth:1.5,
    borderTopWidth:0,
    borderBottomLeftRadius: theme.radius.xl,
    borderBottomRightRadius:theme.radius.xl,
    borderColor: theme.colors.gray,
    padding:5
  },
  contentStyle:{
    color:theme.colors.textDark,
    placeholder:'gray' 
  },
  flatStyle: {
    paddingHorizontal: 8,
    gap:3
  }
});

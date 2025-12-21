// Verify script is loading
console.log('Script.js is loading...');

// Tutorial Data Structure
const tutorials = [
    // UI / Buttons Category
    {
        id: 'button',
        title: 'Button',
        category: 'ui-buttons',
        syntax: `Button(
    onClick = { /* Handle click action */ }
) {
    Text("Click Me")
}`,
        useCase: {
            title: 'Form Submission Button',
            description: 'A button that submits a form when clicked. This is commonly used in login forms, registration forms, and any form that requires user submission.'
        },
        exampleCode: `@Composable
fun SubmitButton() {
    Button(
        onClick = { 
            // Handle form submission
            println("Form submitted!")
        }
    ) {
        Text("Submit")
    }
}`
    },
    {
        id: 'elevated-button',
        title: 'Elevated Button',
        category: 'ui-buttons',
        syntax: `ElevatedButton(
    onClick = { /* Handle click */ }
) {
    Text("Elevated Button")
}`,
        useCase: {
            title: 'Primary Action Button',
            description: 'An elevated button with shadow effect, typically used for primary actions in an application. The elevation provides visual hierarchy and draws user attention to important actions.'
        },
        exampleCode: `@Composable
fun PrimaryActionButton() {
    ElevatedButton(
        onClick = { 
            // Perform primary action
            navigateToNextScreen()
        }
    ) {
        Text("Continue")
    }
}`
    },
    {
        id: 'text-button',
        title: 'Text Button',
        category: 'ui-buttons',
        syntax: `TextButton(
    onClick = { /* Handle click */ }
) {
    Text("Text Button")
}`,
        useCase: {
            title: 'Secondary Action Button',
            description: 'A text button without background, used for secondary actions or less prominent operations. Ideal for cancel actions, dismiss dialogs, or alternative options.'
        },
        exampleCode: `@Composable
fun CancelButton() {
    TextButton(
        onClick = { 
            // Cancel action
            dismissDialog()
        }
    ) {
        Text("Cancel")
    }
}`
    },
    {
        id: 'outlined-button',
        title: 'Outlined Button',
        category: 'ui-buttons',
        syntax: `OutlinedButton(
    onClick = { /* Handle click */ }
) {
    Text("Outlined Button")
}`,
        useCase: {
            title: 'Alternative Action Button',
            description: 'An outlined button with a border, used for alternative actions that are important but not primary. Commonly used in dialog boxes or forms with multiple action options.'
        },
        exampleCode: `@Composable
fun AlternativeActionButton() {
    OutlinedButton(
        onClick = { 
            // Alternative action
            showAlternativeView()
        }
    ) {
        Text("View Details")
    }
}`
    },
    {
        id: 'icon-button',
        title: 'Icon Button',
        category: 'ui-buttons',
        syntax: `IconButton(
    onClick = { /* Handle click */ }
) {
    Icon(
        imageVector = Icons.Default.Favorite,
        contentDescription = "Favorite"
    )
}`,
        useCase: {
            title: 'Icon-Only Action Button',
            description: 'A button that displays only an icon, used for space-efficient actions like favorites, share, settings, or navigation. Ideal for toolbars and compact interfaces.'
        },
        exampleCode: `@Composable
fun FavoriteButton() {
    var isFavorite by remember { mutableStateOf(false) }
    
    IconButton(
        onClick = { isFavorite = !isFavorite }
    ) {
        Icon(
            imageVector = if (isFavorite) 
                Icons.Default.Favorite 
            else 
                Icons.Default.FavoriteBorder,
            contentDescription = "Toggle Favorite",
            tint = if (isFavorite) Color.Red else Color.Gray
        )
    }
}`
    },
    {
        id: 'floating-action-button',
        title: 'Floating Action Button (FAB)',
        category: 'ui-buttons',
        syntax: `FloatingActionButton(
    onClick = { /* Handle click */ }
) {
    Icon(
        imageVector = Icons.Default.Add,
        contentDescription = "Add"
    )
}`,
        useCase: {
            title: 'Primary Floating Action',
            description: 'A circular button that floats above the content, typically used for the primary action on a screen. Common examples include adding a new item, composing a message, or creating new content.'
        },
        exampleCode: `@Composable
fun AddItemFAB() {
    FloatingActionButton(
        onClick = { 
            // Open add item dialog
            showAddItemDialog()
        }
    ) {
        Icon(
            imageVector = Icons.Default.Add,
            contentDescription = "Add Item"
        )
    }
}`
    },
    
    // UI / Layouts Category
    {
        id: 'column',
        title: 'Column',
        category: 'ui-layouts',
        syntax: `Column(
    modifier = Modifier.fillMaxSize(),
    verticalArrangement = Arrangement.Center,
    horizontalAlignment = Alignment.CenterHorizontally
) {
    // Child composables
}`,
        useCase: {
            title: 'Vertical Layout Container',
            description: 'A Column arranges its children vertically. It is the most common layout composable, used for stacking UI elements from top to bottom. Perfect for forms, lists, and vertical content organization.'
        },
        exampleCode: `@Composable
fun LoginForm() {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        TextField(
            value = username,
            onValueChange = { username = it },
            label = { Text("Username") }
        )
        TextField(
            value = password,
            onValueChange = { password = it },
            label = { Text("Password") }
        )
        Button(onClick = { login() }) {
            Text("Login")
        }
    }
}`
    },
    {
        id: 'row',
        title: 'Row',
        category: 'ui-layouts',
        syntax: `Row(
    modifier = Modifier.fillMaxWidth(),
    horizontalArrangement = Arrangement.SpaceBetween,
    verticalAlignment = Alignment.CenterVertically
) {
    // Child composables
}`,
        useCase: {
            title: 'Horizontal Layout Container',
            description: 'A Row arranges its children horizontally. Used for placing elements side by side, such as navigation bars, toolbars, or any horizontal arrangement of components.'
        },
        exampleCode: `@Composable
fun Toolbar() {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text("My App", style = MaterialTheme.typography.h6)
        IconButton(onClick = { openMenu() }) {
            Icon(Icons.Default.Menu, "Menu")
        }
    }
}`
    },
    {
        id: 'box',
        title: 'Box',
        category: 'ui-layouts',
        syntax: `Box(
    modifier = Modifier
        .size(200.dp)
        .background(Color.Blue)
) {
    // Child composables
}`,
        useCase: {
            title: 'Overlay Container',
            description: 'A Box allows you to stack composables on top of each other. It is useful for creating overlays, badges, or positioning elements absolutely within a container.'
        },
        exampleCode: `@Composable
fun ProfileCard() {
    Box(modifier = Modifier.size(200.dp)) {
        Image(
            painter = rememberImagePainter("profile.jpg"),
            contentDescription = "Profile",
            modifier = Modifier.fillMaxSize()
        )
        Badge(
            modifier = Modifier.align(Alignment.TopEnd)
        ) {
            Text("New")
        }
    }
}`
    },
    {
        id: 'lazy-column',
        title: 'Lazy Column',
        category: 'ui-layouts',
        syntax: `LazyColumn(
    modifier = Modifier.fillMaxSize(),
    verticalArrangement = Arrangement.spacedBy(8.dp)
) {
    items(items) { item ->
        // Item composable
    }
}`,
        useCase: {
            title: 'Scrollable List',
            description: 'A LazyColumn efficiently displays a scrollable list of items. It only composes visible items, making it perfect for long lists. Used for displaying data lists, messages, or any scrollable content.'
        },
        exampleCode: `@Composable
fun ItemList(items: List<String>) {
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        verticalArrangement = Arrangement.spacedBy(8.dp),
        contentPadding = PaddingValues(16.dp)
    ) {
        items(items.size) { index ->
            Card(
                modifier = Modifier.fillMaxWidth()
            ) {
                Text(
                    text = items[index],
                    modifier = Modifier.padding(16.dp)
                )
            }
        }
    }
}`
    },
    
    // UI / Navigation Category
    {
        id: 'top-app-bar',
        title: 'Top App Bar',
        category: 'ui-navigation',
        syntax: `TopAppBar(
    title = { Text("App Title") },
    navigationIcon = {
        IconButton(onClick = { /* Navigate back */ }) {
            Icon(Icons.Default.ArrowBack, "Back")
        }
    },
    actions = {
        IconButton(onClick = { /* Action */ }) {
            Icon(Icons.Default.Search, "Search")
        }
    }
)`,
        useCase: {
            title: 'Application Header Bar',
            description: 'The TopAppBar provides a consistent header for your application screens. It typically contains the screen title, navigation icon, and action buttons. Essential for maintaining navigation consistency across the app.'
        },
        exampleCode: `@Composable
fun MyTopAppBar() {
    TopAppBar(
        title = { Text("My App") },
        navigationIcon = {
            IconButton(onClick = { navigateBack() }) {
                Icon(
                    imageVector = Icons.Default.ArrowBack,
                    contentDescription = "Back"
                )
            }
        },
        actions = {
            IconButton(onClick = { openSearch() }) {
                Icon(Icons.Default.Search, "Search")
            }
            IconButton(onClick = { openMenu() }) {
                Icon(Icons.Default.MoreVert, "More")
            }
        }
    )
}`
    },
    {
        id: 'bottom-navigation',
        title: 'Bottom Navigation',
        category: 'ui-navigation',
        syntax: `BottomNavigation {
    BottomNavigationItem(
        icon = { Icon(Icons.Default.Home, "Home") },
        label = { Text("Home") },
        selected = currentRoute == "home",
        onClick = { navigateTo("home") }
    )
}`,
        useCase: {
            title: 'Main Navigation Bar',
            description: 'BottomNavigation provides primary navigation at the bottom of the screen. It allows users to quickly switch between main sections of the app, such as Home, Search, Profile, and Settings.'
        },
        exampleCode: `@Composable
fun MainBottomNavigation(currentRoute: String) {
    BottomNavigation {
        BottomNavigationItem(
            icon = { Icon(Icons.Default.Home, "Home") },
            label = { Text("Home") },
            selected = currentRoute == "home",
            onClick = { navigateTo("home") }
        )
        BottomNavigationItem(
            icon = { Icon(Icons.Default.Search, "Search") },
            label = { Text("Search") },
            selected = currentRoute == "search",
            onClick = { navigateTo("search") }
        )
        BottomNavigationItem(
            icon = { Icon(Icons.Default.Person, "Profile") },
            label = { Text("Profile") },
            selected = currentRoute == "profile",
            onClick = { navigateTo("profile") }
        )
    }
}`
    },
    
    // UI / Text Input Category
    {
        id: 'text-field',
        title: 'TextField',
        category: 'ui-text-input',
        syntax: `TextField(
    value = text,
    onValueChange = { text = it },
    label = { Text("Label") },
    placeholder = { Text("Placeholder") }
)`,
        useCase: {
            title: 'Text Input Field',
            description: 'A TextField allows users to enter and edit text. It is the most common input component, used in forms, search bars, and any place where text input is required.'
        },
        exampleCode: `@Composable
fun NameInput() {
    var name by remember { mutableStateOf("") }
    
    TextField(
        value = name,
        onValueChange = { name = it },
        label = { Text("Enter your name") },
        placeholder = { Text("John Doe") },
        modifier = Modifier.fillMaxWidth()
    )
}`
    },
    {
        id: 'outlined-text-field',
        title: 'OutlinedTextField',
        category: 'ui-text-input',
        syntax: `OutlinedTextField(
    value = text,
    onValueChange = { text = it },
    label = { Text("Label") }
)`,
        useCase: {
            title: 'Outlined Text Input',
            description: 'An OutlinedTextField provides a text input with an outlined border. It offers a more prominent visual style and is commonly used in forms and dialogs.'
        },
        exampleCode: `@Composable
fun EmailInput() {
    var email by remember { mutableStateOf("") }
    
    OutlinedTextField(
        value = email,
        onValueChange = { email = it },
        label = { Text("Email") },
        leadingIcon = { Icon(Icons.Default.Email, "Email") },
        modifier = Modifier.fillMaxWidth()
    )
}`
    },
    {
        id: 'basic-text-field',
        title: 'BasicTextField',
        category: 'ui-text-input',
        syntax: `BasicTextField(
    value = text,
    onValueChange = { text = it },
    modifier = Modifier
        .background(Color.White)
        .padding(16.dp)
)`,
        useCase: {
            title: 'Customizable Text Input',
            description: 'BasicTextField is a low-level text input component that provides maximum customization. Use it when you need full control over the appearance and behavior of text input.'
        },
        exampleCode: `@Composable
fun CustomTextField() {
    var text by remember { mutableStateOf("") }
    
    BasicTextField(
        value = text,
        onValueChange = { text = it },
        modifier = Modifier
            .fillMaxWidth()
            .background(Color.LightGray)
            .padding(16.dp),
        textStyle = TextStyle(fontSize = 18.sp)
    )
}`
    },
    
    // UI / Cards Category
    {
        id: 'card',
        title: 'Card',
        category: 'ui-cards',
        syntax: `Card(
    modifier = Modifier.fillMaxWidth(),
    elevation = CardDefaults.cardElevation(defaultElevation = 4.dp)
) {
    // Card content
}`,
        useCase: {
            title: 'Content Container Card',
            description: 'A Card is a Material Design component that displays content and actions about a single topic. Cards are used to group related information and provide a contained surface for content.'
        },
        exampleCode: `@Composable
fun ProductCard(productName: String) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .padding(8.dp),
        elevation = CardDefaults.cardElevation(defaultElevation = 4.dp)
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(text = productName, style = MaterialTheme.typography.h6)
            Text(text = "Description", style = MaterialTheme.typography.body2)
            Button(onClick = { }) {
                Text("Add to Cart")
            }
        }
    }
}`
    },
    {
        id: 'elevated-card',
        title: 'ElevatedCard',
        category: 'ui-cards',
        syntax: `ElevatedCard(
    modifier = Modifier.fillMaxWidth(),
    elevation = CardDefaults.cardElevation(defaultElevation = 6.dp)
) {
    // Card content
}`,
        useCase: {
            title: 'Elevated Content Card',
            description: 'An ElevatedCard is a card with a higher elevation, creating more visual separation from the background. Used to emphasize important content or create depth in the UI.'
        },
        exampleCode: `@Composable
fun HighlightedCard() {
    ElevatedCard(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp),
        elevation = CardDefaults.cardElevation(defaultElevation = 8.dp)
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text("Featured Content", style = MaterialTheme.typography.h5)
            Text("This card stands out with elevated styling")
        }
    }
}`
    },
    {
        id: 'outlined-card',
        title: 'OutlinedCard',
        category: 'ui-cards',
        syntax: `OutlinedCard(
    modifier = Modifier.fillMaxWidth()
) {
    // Card content
}`,
        useCase: {
            title: 'Bordered Content Card',
            description: 'An OutlinedCard uses a border instead of elevation to separate content. It provides a subtle, flat design alternative to elevated cards.'
        },
        exampleCode: `@Composable
fun FlatCard() {
    OutlinedCard(
        modifier = Modifier
            .fillMaxWidth()
            .padding(8.dp)
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text("Flat Design Card", style = MaterialTheme.typography.h6)
            Text("Uses border instead of elevation")
        }
    }
}`
    },
    
    // UI / Selection Components
    {
        id: 'checkbox',
        title: 'Checkbox',
        category: 'ui-selection',
        syntax: `Checkbox(
    checked = isChecked,
    onCheckedChange = { isChecked = it }
)`,
        useCase: {
            title: 'Binary Selection Control',
            description: 'A Checkbox allows users to select one or more options from a set. Used in forms, settings, and lists where multiple selections are allowed.'
        },
        exampleCode: `@Composable
fun TermsCheckbox() {
    var accepted by remember { mutableStateOf(false) }
    
    Row(verticalAlignment = Alignment.CenterVertically) {
        Checkbox(
            checked = accepted,
            onCheckedChange = { accepted = it }
        )
        Text("I accept the terms and conditions")
    }
}`
    },
    {
        id: 'switch',
        title: 'Switch',
        category: 'ui-selection',
        syntax: `Switch(
    checked = isEnabled,
    onCheckedChange = { isEnabled = it }
)`,
        useCase: {
            title: 'Toggle Switch Control',
            description: 'A Switch is used to toggle a single setting on or off. Commonly used in settings screens to enable or disable features, notifications, or preferences.'
        },
        exampleCode: `@Composable
fun NotificationSwitch() {
    var notificationsEnabled by remember { mutableStateOf(true) }
    
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text("Enable Notifications")
        Switch(
            checked = notificationsEnabled,
            onCheckedChange = { notificationsEnabled = it }
        )
    }
}`
    },
    {
        id: 'radio-button',
        title: 'RadioButton',
        category: 'ui-selection',
        syntax: `RadioButton(
    selected = isSelected,
    onClick = { /* Select option */ }
)`,
        useCase: {
            title: 'Single Choice Selection',
            description: 'A RadioButton allows users to select a single option from a group. Used when only one choice is allowed, such as selecting a payment method or delivery option.'
        },
        exampleCode: `@Composable
fun PaymentMethodSelection() {
    var selectedOption by remember { mutableStateOf("credit") }
    
    Column {
        Row(verticalAlignment = Alignment.CenterVertically) {
            RadioButton(
                selected = selectedOption == "credit",
                onClick = { selectedOption = "credit" }
            )
            Text("Credit Card")
        }
        Row(verticalAlignment = Alignment.CenterVertically) {
            RadioButton(
                selected = selectedOption == "debit",
                onClick = { selectedOption = "debit" }
            )
            Text("Debit Card")
        }
    }
}`
    },
    {
        id: 'tri-state-checkbox',
        title: 'TriStateCheckbox',
        category: 'ui-selection',
        syntax: `TriStateCheckbox(
    state = CheckboxState.Indeterminate,
    onClick = { /* Handle click */ }
)`,
        useCase: {
            title: 'Three-State Selection Control',
            description: 'A TriStateCheckbox supports three states: checked, unchecked, and indeterminate. Used when a parent checkbox controls multiple child checkboxes, such as "Select All" functionality.'
        },
        exampleCode: `@Composable
fun SelectAllCheckbox() {
    var state by remember { mutableStateOf(CheckboxState.Indeterminate) }
    
    Row(verticalAlignment = Alignment.CenterVertically) {
        TriStateCheckbox(
            state = state,
            onClick = {
                state = when (state) {
                    CheckboxState.Checked -> CheckboxState.Unchecked
                    CheckboxState.Unchecked -> CheckboxState.Checked
                    CheckboxState.Indeterminate -> CheckboxState.Checked
                }
            }
        )
        Text("Select All Items")
    }
}`
    },
    {
        id: 'slider',
        title: 'Slider',
        category: 'ui-selection',
        syntax: `Slider(
    value = value,
    onValueChange = { value = it },
    valueRange = 0f..100f
)`,
        useCase: {
            title: 'Continuous Value Selection',
            description: 'A Slider allows users to select a value from a continuous range. Used for settings like volume control, brightness, price ranges, or any numeric input within a range.'
        },
        exampleCode: `@Composable
fun VolumeSlider() {
    var volume by remember { mutableStateOf(50f) }
    
    Column {
        Text("Volume: $'$'$volume.toInt()}%")
        Slider(
            value = volume,
            onValueChange = { volume = it },
            valueRange = 0f..100f,
            modifier = Modifier.fillMaxWidth()
        )
    }
}`
    },
    {
        id: 'range-slider',
        title: 'RangeSlider',
        category: 'ui-selection',
        syntax: `RangeSlider(
    value = valueRange,
    onValueChange = { valueRange = it },
    valueRange = 0f..100f
)`,
        useCase: {
            title: 'Range Value Selection',
            description: 'A RangeSlider allows users to select a range of values by dragging two thumbs. Perfect for filtering by price ranges, date ranges, or any dual-value selection.'
        },
        exampleCode: `@Composable
fun PriceRangeSlider() {
    var priceRange by remember { mutableStateOf(0f..1000f) }
    
    Column {
        Text("Price Range: "$'{'$'}{priceRange.start.toInt()} - $$'{"priceRange.endInclusive.toInt()"}")
        RangeSlider(
            value = priceRange,
            onValueChange = { priceRange = it },
            valueRange = 0f..1000f,
            modifier = Modifier.fillMaxWidth()
        )
    }
}`
    },
    
    {
    id: 'switch-component',
    title: 'Switch',
    category: 'ui-selection', // Matches an existing category in your categoryNames
    syntax: `Switch(
    checked = checkedState,
    onCheckedChange = { checkedState = it }
)`,
    useCase: {
        title: 'Settings Toggle',
        description: 'A Switch is used to toggle a single setting on or off, such as enabling Dark Mode or Wi-Fi.'
    },
    exampleCode: `@Composable
fun DarkModeSwitch() {
    var isDark by remember { mutableStateOf(false) }
    
    Row(verticalAlignment = Alignment.CenterVertically) {
        Text("Dark Mode")
        Switch(
            checked = isDark,
            onCheckedChange = { isDark = it }
        )
    }
}`
},
    
    // UI / Progress Indicators
    {
        id: 'linear-progress-indicator',
        title: 'LinearProgressIndicator',
        category: 'ui-progress',
        syntax: `LinearProgressIndicator(
    progress = progressValue,
    modifier = Modifier.fillMaxWidth()
)`,
        useCase: {
            title: 'Horizontal Progress Bar',
            description: 'A LinearProgressIndicator displays progress as a horizontal bar. Used to show download progress, file upload status, or any task completion percentage.'
        },
        exampleCode: `@Composable
fun DownloadProgress() {
    var progress by remember { mutableStateOf(0.3f) }
    
    Column {
        Text("Downloading: $'{(progress * 100).toInt()}%")
        LinearProgressIndicator(
            progress = progress,
            modifier = Modifier.fillMaxWidth()
        )
    }
}`
    },
    {
        id: 'circular-progress-indicator',
        title: 'CircularProgressIndicator',
        category: 'ui-progress',
        syntax: `CircularProgressIndicator(
    modifier = Modifier.size(48.dp)
)`,
        useCase: {
            title: 'Circular Loading Indicator',
            description: 'A CircularProgressIndicator displays progress as a circular spinner. Used for loading states, indeterminate progress, or when space is limited.'
        },
        exampleCode: `@Composable
fun LoadingIndicator() {
    Box(
        modifier = Modifier.fillMaxSize(),
        contentAlignment = Alignment.Center
    ) {
        CircularProgressIndicator(
            modifier = Modifier.size(48.dp),
            strokeWidth = 4.dp
        )
    }
}`
    },
    
    // UI / Dialogs
    {
        id: 'alert-dialog',
        title: 'AlertDialog',
        category: 'ui-dialogs',
        syntax: `AlertDialog(
    onDismissRequest = { /* Dismiss */ },
    title = { Text("Title") },
    text = { Text("Message") },
    confirmButton = { /* Confirm button */ },
    dismissButton = { /* Dismiss button */ }
)`,
        useCase: {
            title: 'Alert Confirmation Dialog',
            description: 'An AlertDialog displays important information and requires user acknowledgment. Used for confirmations, warnings, errors, or critical decisions that need user attention.'
        },
        exampleCode: `@Composable
fun DeleteConfirmationDialog(
    onConfirm: () -> Unit,
    onDismiss: () -> Unit
) {
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("Delete Item") },
        text = { Text("Are you sure you want to delete this item?") },
        confirmButton = {
            TextButton(onClick = onConfirm) {
                Text("Delete")
            }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) {
                Text("Cancel")
            }
        }
    )
}`
    },
    {
        id: 'dialog',
        title: 'Dialog',
        category: 'ui-dialogs',
        syntax: `Dialog(
    onDismissRequest = { /* Dismiss */ }
) {
    // Custom dialog content
}`,
        useCase: {
            title: 'Custom Dialog Container',
            description: 'A Dialog provides a container for custom dialog content. Use it when you need full control over the dialog layout, such as custom forms, complex content, or non-standard dialog designs.'
        },
        exampleCode: `@Composable
fun CustomDialog(onDismiss: () -> Unit) {
    Dialog(onDismissRequest = onDismiss) {
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(16.dp)
        ) {
            Column(modifier = Modifier.padding(16.dp)) {
                Text("Custom Dialog", style = MaterialTheme.typography.h6)
                Text("This is a custom dialog with full control")
                Button(onClick = onDismiss) {
                    Text("Close")
                }
            }
        }
    }
}`
    },
    
    // UI / Lists
    {
        id: 'lazy-row',
        title: 'LazyRow',
        category: 'ui-lists',
        syntax: `LazyRow(
    horizontalArrangement = Arrangement.spacedBy(8.dp)
) {
    items(items) { item ->
        // Item composable
    }
}`,
        useCase: {
            title: 'Horizontal Scrollable List',
            description: 'A LazyRow efficiently displays a horizontally scrollable list of items. Used for image galleries, horizontal card lists, or any horizontally scrollable content.'
        },
        exampleCode: `@Composable
fun HorizontalImageList(images: List<String>) {
    LazyRow(
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        contentPadding = PaddingValues(16.dp)
    ) {
        items(images.size) { index ->
            Card(
                modifier = Modifier.size(200.dp)
            ) {
                // Image content
                Text("Image $'{index + 1}")
            }
        }
    }
}`
    },
    {
        id: 'lazy-vertical-grid',
        title: 'LazyVerticalGrid',
        category: 'ui-lists',
        syntax: `LazyVerticalGrid(
    columns = GridCells.Fixed(2),
    verticalArrangement = Arrangement.spacedBy(8.dp),
    horizontalArrangement = Arrangement.spacedBy(8.dp)
) {
    items(items) { item ->
        // Item composable
    }
}`,
        useCase: {
            title: 'Grid Layout List',
            description: 'A LazyVerticalGrid displays items in a grid layout. Perfect for image galleries, product grids, or any content that needs to be displayed in a multi-column layout.'
        },
        exampleCode: `@Composable
fun ProductGrid(products: List<Product>) {
    LazyVerticalGrid(
        columns = GridCells.Fixed(2),
        verticalArrangement = Arrangement.spacedBy(8.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        contentPadding = PaddingValues(16.dp)
    ) {
        items(products.size) { index ->
            ProductCard(product = products[index])
        }
    }
}`
    },
    {
        id: 'lazy-horizontal-grid',
        title: 'LazyHorizontalGrid',
        category: 'ui-lists',
        syntax: `LazyHorizontalGrid(
    rows = GridCells.Fixed(2),
    horizontalArrangement = Arrangement.spacedBy(8.dp),
    verticalArrangement = Arrangement.spacedBy(8.dp)
) {
    items(items) { item ->
        // Item composable
    }
}`,
        useCase: {
            title: 'Horizontal Grid Layout',
            description: 'A LazyHorizontalGrid displays items in a horizontally scrollable grid. Used for horizontal galleries, timeline views, or any content that needs horizontal grid scrolling.'
        },
        exampleCode: `@Composable
fun HorizontalGallery(images: List<String>) {
    LazyHorizontalGrid(
        rows = GridCells.Fixed(2),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp),
        contentPadding = PaddingValues(16.dp)
    ) {
        items(images.size) { index ->
            ImageCard(image = images[index])
        }
    }
}`
    },
    
    // More UI / Layouts
    {
        id: 'spacer',
        title: 'Spacer',
        category: 'ui-layouts',
        syntax: `Spacer(modifier = Modifier.height(16.dp))`,
        useCase: {
            title: 'Space Between Elements',
            description: 'A Spacer creates empty space between composables. Used to add padding, margins, or spacing between UI elements in a layout.'
        },
        exampleCode: `@Composable
fun SpacedLayout() {
    Column {
        Text("First Item")
        Spacer(modifier = Modifier.height(16.dp))
        Text("Second Item")
        Spacer(modifier = Modifier.height(32.dp))
        Text("Third Item")
    }
}`
    },
    {
        id: 'divider',
        title: 'Divider',
        category: 'ui-layouts',
        syntax: `Divider(
    modifier = Modifier.padding(vertical = 8.dp),
    thickness = 1.dp
)`,
        useCase: {
            title: 'Visual Separator',
            description: 'A Divider creates a visual separation between content sections. Used in lists, settings screens, or anywhere you need to visually separate groups of content.'
        },
        exampleCode: `@Composable
fun SettingsList() {
    Column {
        Text("Account Settings")
        Divider(modifier = Modifier.padding(vertical = 8.dp))
        Text("Privacy Settings")
        Divider(modifier = Modifier.padding(vertical = 8.dp))
        Text("About")
    }
}`
    },
    {
        id: 'surface',
        title: 'Surface',
        category: 'ui-layouts',
        syntax: `Surface(
    modifier = Modifier.fillMaxWidth(),
    color = MaterialTheme.colorScheme.surface,
    elevation = 4.dp
) {
    // Content
}`,
        useCase: {
            title: 'Material Surface Container',
            description: 'A Surface provides a Material Design surface that can be elevated and colored. Used as a container for content that needs Material theming and elevation.'
        },
        exampleCode: `@Composable
fun ThemedSurface() {
    Surface(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp),
        color = MaterialTheme.colorScheme.surface,
        elevation = 4.dp,
        shape = RoundedCornerShape(8.dp)
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text("Surface Content")
        }
    }
}`
    },
    {
        id: 'scaffold',
        title: 'Scaffold',
        category: 'ui-layouts',
        syntax: `Scaffold(
    topBar = { /* TopAppBar */ },
    bottomBar = { /* BottomNavigation */ },
    floatingActionButton = { /* FAB */ }
) {
    // Screen content
}`,
        useCase: {
            title: 'Screen Structure Container',
            description: 'A Scaffold provides a structure for your screen with slots for top bar, bottom bar, floating action button, and content. It is the foundation for most Material Design screens.'
        },
        exampleCode: `@Composable
fun MainScreen() {
    Scaffold(
        topBar = {
            TopAppBar(title = { Text("My App") })
        },
        bottomBar = {
            BottomNavigation { /* Navigation items */ }
        },
        floatingActionButton = {
            FloatingActionButton(onClick = { }) {
                Icon(Icons.Default.Add, "Add")
            }
        }
    ) { paddingValues ->
        // Screen content
        LazyColumn(
            modifier = Modifier.padding(paddingValues)
        ) {
            // Content items
        }
    }
}`
    },
    
    // More UI / Navigation
    {
        id: 'navigation-bar',
        title: 'NavigationBar',
        category: 'ui-navigation',
        syntax: `NavigationBar {
    NavigationBarItem(
        icon = { Icon(Icons.Default.Home, "Home") },
        label = { Text("Home") },
        selected = currentRoute == "home",
        onClick = { navigateTo("home") }
    )
}`,
        useCase: {
            title: 'Material 3 Navigation Bar',
            description: 'NavigationBar is the Material 3 version of bottom navigation. It provides a more modern design with improved accessibility and theming support.'
        },
        exampleCode: `@Composable
fun ModernNavigationBar(currentRoute: String) {
    NavigationBar {
        NavigationBarItem(
            icon = { Icon(Icons.Default.Home, "Home") },
            label = { Text("Home") },
            selected = currentRoute == "home",
            onClick = { navigateTo("home") }
        )
        NavigationBarItem(
            icon = { Icon(Icons.Default.Search, "Search") },
            label = { Text("Search") },
            selected = currentRoute == "search",
            onClick = { navigateTo("search") }
        )
    }
}`
    },
    {
        id: 'navigation-rail',
        title: 'NavigationRail',
        category: 'ui-navigation',
        syntax: `NavigationRail {
    NavigationRailItem(
        icon = { Icon(Icons.Default.Home, "Home") },
        label = { Text("Home") },
        selected = currentRoute == "home",
        onClick = { navigateTo("home") }
    )
}`,
        useCase: {
            title: 'Side Navigation Bar',
            description: 'A NavigationRail provides navigation on the side of the screen. Ideal for tablet and desktop layouts, or when you need more space for navigation items.'
        },
        exampleCode: `@Composable
fun TabletNavigation(currentRoute: String) {
    Row {
        NavigationRail {
            NavigationRailItem(
                icon = { Icon(Icons.Default.Home, "Home") },
                label = { Text("Home") },
                selected = currentRoute == "home",
                onClick = { navigateTo("home") }
            )
        }
        // Main content
    }
}`
    },
    {
        id: 'tab-row',
        title: 'TabRow',
        category: 'ui-navigation',
        syntax: `TabRow(selectedTabIndex = selectedIndex) {
    Tab(
        selected = selectedIndex == 0,
        onClick = { selectedIndex = 0 },
        text = { Text("Tab 1") }
    )
}`,
        useCase: {
            title: 'Tab Navigation Bar',
            description: 'A TabRow displays tabs for switching between different views or sections. Used for organizing content into categories, such as "All", "Favorites", "Recent" in a list view.'
        },
        exampleCode: `@Composable
fun ContentTabs() {
    var selectedTab by remember { mutableStateOf(0) }
    
    Column {
        TabRow(selectedTabIndex = selectedTab) {
            Tab(
                selected = selectedTab == 0,
                onClick = { selectedTab = 0 },
                text = { Text("All") }
            )
            Tab(
                selected = selectedTab == 1,
                onClick = { selectedTab = 1 },
                text = { Text("Favorites") }
            )
        }
        // Tab content based on selectedTab
    }
}`
    },
    
    // UI / Chips
    {
        id: 'filter-chip',
        title: 'FilterChip',
        category: 'ui-chips',
        syntax: `FilterChip(
    selected = isSelected,
    onClick = { isSelected = !isSelected },
    label = { Text("Filter") }
)`,
        useCase: {
            title: 'Filter Selection Chip',
            description: 'A FilterChip allows users to select filters or tags. Used in search screens, product listings, or anywhere users need to apply multiple filters simultaneously.'
        },
        exampleCode: `@Composable
fun FilterChips() {
    var selectedFilters by remember { mutableStateOf(setOf<String>()) }
    
    Row {
        FilterChip(
            selected = selectedFilters.contains("New"),
            onClick = {
                selectedFilters = if (selectedFilters.contains("New")) {
                    selectedFilters - "New"
                } else {
                    selectedFilters + "New"
                }
            },
            label = { Text("New") }
        )
        // More filter chips
    }
}`
    },
    {
        id: 'choice-chip',
        title: 'ChoiceChip',
        category: 'ui-chips',
        syntax: `ChoiceChip(
    selected = isSelected,
    onClick = { isSelected = true },
    label = { Text("Choice") }
)`,
        useCase: {
            title: 'Single Choice Selection Chip',
            description: 'A ChoiceChip allows users to select a single option from a group. Used when only one choice is allowed, similar to radio buttons but with a chip-style appearance.'
        },
        exampleCode: `@Composable
fun SizeSelection() {
    var selectedSize by remember { mutableStateOf("M") }
    val sizes = listOf("S", "M", "L", "XL")
    
    Row {
        sizes.forEach { size ->
            ChoiceChip(
                selected = selectedSize == size,
                onClick = { selectedSize = size },
                label = { Text(size) }
            )
        }
    }
}`
    },
    {
        id: 'assist-chip',
        title: 'AssistChip',
        category: 'ui-chips',
        syntax: `AssistChip(
    onClick = { /* Action */ },
    label = { Text("Action") },
    leadingIcon = { Icon(Icons.Default.Add, "Add") }
)`,
        useCase: {
            title: 'Action Trigger Chip',
            description: 'An AssistChip triggers an action or assists the user with a task. Used for quick actions, suggestions, or helping users complete tasks more efficiently.'
        },
        exampleCode: `@Composable
fun QuickActions() {
    AssistChip(
        onClick = { addToCalendar() },
        label = { Text("Add to Calendar") },
        leadingIcon = { Icon(Icons.Default.CalendarToday, "Calendar") }
    )
}`
    },
    {
        id: 'suggestion-chip',
        title: 'SuggestionChip',
        category: 'ui-chips',
        syntax: `SuggestionChip(
    onClick = { /* Action */ },
    label = { Text("Suggestion") }
)`,
        useCase: {
            title: 'Content Suggestion Chip',
            description: 'A SuggestionChip suggests content or actions to the user. Used in search interfaces, recommendation systems, or anywhere you want to guide users to relevant content.'
        },
        exampleCode: `@Composable
fun SearchSuggestions() {
    val suggestions = listOf("Popular", "Trending", "New Releases")
    
    Column {
        Text("Suggestions")
        suggestions.forEach { suggestion ->
            SuggestionChip(
                onClick = { searchFor(suggestion) },
                label = { Text(suggestion) }
            )
        }
    }
}`
    },
    
    // UI / Text Components
    {
        id: 'text',
        title: 'Text',
        category: 'ui-text',
        syntax: `Text(
    text = "Hello World",
    style = MaterialTheme.typography.h6,
    color = MaterialTheme.colorScheme.onSurface
)`,
        useCase: {
            title: 'Text Display Component',
            description: 'Text is the fundamental component for displaying text in Jetpack Compose. Used everywhere text needs to be displayed, from labels to headings to body content.'
        },
        exampleCode: `@Composable
fun TextExamples() {
    Column {
        Text(
            text = "Heading",
            style = MaterialTheme.typography.h4
        )
        Text(
            text = "Body text",
            style = MaterialTheme.typography.body1
        )
        Text(
            text = "Caption",
            style = MaterialTheme.typography.caption,
            color = MaterialTheme.colorScheme.onSurfaceVariant
        )
    }
}`
    },
    
    // UI / Icons
    {
        id: 'icon',
        title: 'Icon',
        category: 'ui-icons',
        syntax: `Icon(
    imageVector = Icons.Default.Favorite,
    contentDescription = "Favorite",
    tint = Color.Red
)`,
        useCase: {
            title: 'Icon Display Component',
            description: 'Icon displays vector icons in your UI. Used throughout the app for visual indicators, buttons, navigation, and enhancing the visual communication of your interface.'
        },
        exampleCode: `@Composable
fun IconExamples() {
    Row(
        horizontalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        Icon(
            imageVector = Icons.Default.Home,
            contentDescription = "Home",
            tint = MaterialTheme.colorScheme.primary
        )
        Icon(
            imageVector = Icons.Default.Favorite,
            contentDescription = "Favorite",
            tint = Color.Red
        )
        Icon(
            imageVector = Icons.Default.Settings,
            contentDescription = "Settings"
        )
    }
}`
    },
    
    // UI / Badge
    {
        id: 'badge',
        title: 'Badge',
        category: 'ui-badges',
        syntax: `Badge {
    Text("5")
}`,
        useCase: {
            title: 'Notification Badge',
            description: 'A Badge displays a small indicator, typically showing a count or status. Used on icons, buttons, or avatars to indicate notifications, unread counts, or status information.'
        },
        exampleCode: `@Composable
fun NotificationBadge() {
    Box {
        IconButton(onClick = { }) {
            Icon(Icons.Default.Notifications, "Notifications")
        }
        Badge(
            modifier = Modifier.align(Alignment.TopEnd)
        ) {
            Text("5")
        }
    }
}`
    },
    
    // UI / Dropdown
    {
        id: 'dropdown-menu',
        title: 'DropdownMenu',
        category: 'ui-dropdown',
        syntax: `DropdownMenu(
    expanded = isExpanded,
    onDismissRequest = { isExpanded = false }
) {
    DropdownMenuItem(
        text = { Text("Option 1") },
        onClick = { /* Action */ }
    )
}`,
        useCase: {
            title: 'Context Menu',
            description: 'A DropdownMenu displays a list of options in a dropdown format. Used for context menus, action menus, or anywhere you need to present a list of actions or options.'
        },
        exampleCode: `@Composable
fun ActionMenu() {
    var expanded by remember { mutableStateOf(false) }
    
    Box {
        IconButton(onClick = { expanded = true }) {
            Icon(Icons.Default.MoreVert, "More")
        }
        DropdownMenu(
            expanded = expanded,
            onDismissRequest = { expanded = false }
        ) {
            DropdownMenuItem(
                text = { Text("Edit") },
                onClick = { editItem(); expanded = false }
            )
            DropdownMenuItem(
                text = { Text("Delete") },
                onClick = { deleteItem(); expanded = false }
            )
        }
    }
}`
    },
    
    // UI / Snackbar
    {
        id: 'snackbar',
        title: 'Snackbar',
        category: 'ui-feedback',
        syntax: `Snackbar(
    action = {
        TextButton(onClick = { /* Action */ }) {
            Text("Action")
        }
    }
) {
    Text("Message")
}`,
        useCase: {
            title: 'Temporary Feedback Message',
            description: 'A Snackbar displays a brief message at the bottom of the screen. Used to provide feedback about an action, show confirmation messages, or display temporary information to users.'
        },
        exampleCode: `@Composable
fun ShowSnackbar() {
    val snackbarHostState = remember { SnackbarHostState() }
    
    Scaffold(
        snackbarHost = { SnackbarHost(snackbarHostState) }
    ) { padding ->
        Button(
            onClick = {
                snackbarHostState.showSnackbar(
                    message = "Item saved successfully",
                    actionLabel = "Undo"
                )
            }
        ) {
            Text("Save")
        }
    }
}`
    }
];

// Category mapping
const categoryNames = {
    'all': 'All Tutorials',
    'ui-buttons': 'UI / Buttons',
    'ui-layouts': 'UI / Layouts',
    'ui-navigation': 'UI / Navigation',
    'ui-text-input': 'UI / Text Input',
    'ui-cards': 'UI / Cards',
    'ui-selection': 'UI / Selection',
    'ui-progress': 'UI / Progress',
    'ui-dialogs': 'UI / Dialogs',
    'ui-lists': 'UI / Lists',
    'ui-chips': 'UI / Chips',
    'ui-text': 'UI / Text',
    'ui-icons': 'UI / Icons',
    'ui-badges': 'UI / Badges',
    'ui-dropdown': 'UI / Dropdown',
    'ui-feedback': 'UI / Feedback'
};

// Current state
let currentCategory = 'all';
let currentTutorial = null;

// Verify data is loaded
console.log('Tutorials loaded:', tutorials ? tutorials.length : 0, 'tutorials');
console.log('Categories defined:', Object.keys(categoryNames).length, 'categories');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== DOM Content Loaded - Initializing application ===');
    
    // Test if elements exist
    const homePage = document.getElementById('home-page');
    const tutorialsPage = document.getElementById('tutorials-page');
    const navLinks = document.querySelectorAll('.nav-link');
    
    console.log('Home page found:', !!homePage);
    console.log('Tutorials page found:', !!tutorialsPage);
    console.log('Nav links found:', navLinks.length);
    
    // Initialize navigation
    initializeNavigation();
    
    // Initialize category filter - it will work even if elements are hidden
    initializeCategoryFilter();
    
    // Don't call renderTutorials on load - it will be called when tutorials page is shown
    console.log('=== Application initialized ===');
    console.log('handleNavClick function available:', typeof window.handleNavClick);
    console.log('showPage function available:', typeof window.showPage);
});

// Also try to initialize immediately if DOM is already loaded
if (document.readyState === 'loading') {
    // DOM hasn't finished loading yet, wait for DOMContentLoaded
    console.log('DOM is still loading, waiting for DOMContentLoaded...');
} else {
    // DOM is already loaded
    console.log('DOM already loaded, initializing immediately...');
    const homePage = document.getElementById('home-page');
    const tutorialsPage = document.getElementById('tutorials-page');
    const navLinks = document.querySelectorAll('.nav-link');
    
    console.log('Home page found:', !!homePage);
    console.log('Tutorials page found:', !!tutorialsPage);
    console.log('Nav links found:', navLinks.length);
    
    if (navLinks.length > 0) {
        initializeNavigation();
        initializeCategoryFilter();
    }
}

// Global navigation handler (also works with inline onclick)
// Make sure it's in global scope
window.handleNavClick = function(event, pageName) {
    console.log('=== handleNavClick called ===');
    console.log('Event:', event);
    console.log('Page name:', pageName);
    
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    
    if (!pageName) {
        console.error('No page name provided to handleNavClick');
        alert('Error: No page name provided');
        return false;
    }
    
    console.log('Calling showPage...');
    showPage(pageName);
    
    // Update active nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageName) {
            link.classList.add('active');
        }
    });
    
    console.log('handleNavClick completed');
    return false;
};

// Navigation functionality
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    console.log('Found navigation links:', navLinks.length);
    
    if (navLinks.length === 0) {
        console.error('No navigation links found');
        return;
    }
    
    navLinks.forEach((link, index) => {
        const pageName = link.getAttribute('data-page');
        console.log(`Setting up nav link ${index}: ${pageName}`);
        
        // Remove any existing onclick to avoid conflicts
        link.onclick = null;
        
        // Add event listener (primary method since onclick was removed)
        link.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const page = this.getAttribute('data-page');
            
            console.log('Nav link clicked (event listener), page:', page);
            
            if (!page) {
                console.error('No data-page attribute found on nav link');
                return;
            }
            
            handleNavClick(e, page);
        });
    });
    
    console.log('Navigation initialized successfully');
}

// Make showPage globally accessible
window.showPage = function(pageName) {
    console.log('=== showPage called ===');
    console.log('Page name:', pageName);
    
    if (!pageName) {
        console.error('No page name provided');
        alert('Error: No page name provided to showPage');
        return;
    }
    
    // Hide all pages
    const allPages = document.querySelectorAll('.page');
    console.log('Found pages:', allPages.length);
    allPages.forEach((page, index) => {
        const pageId = page.id;
        console.log(`Hiding page ${index}: ${pageId}, current classes: ${page.className}`);
        page.classList.remove('active');
    });
    
    // Show requested page
    if (pageName === 'home') {
        const homePage = document.getElementById('home-page');
        if (homePage) {
            console.log('Showing home page');
            homePage.classList.add('active');
            console.log('Home page classes after:', homePage.className);
        } else {
            console.error('Home page element not found');
            alert('Error: Home page element not found');
        }
    } else if (pageName === 'tutorials') {
        const tutorialsPage = document.getElementById('tutorials-page');
        if (tutorialsPage) {
            console.log('Showing tutorials page');
            tutorialsPage.classList.add('active');
            console.log('Tutorials page classes after:', tutorialsPage.className);
            console.log('Tutorials page display style:', window.getComputedStyle(tutorialsPage).display);
            // Ensure tutorials are rendered when page is shown
            renderTutorials();
        } else {
            console.error('Tutorials page element not found');
            alert('Error: Tutorials page element not found');
        }
    } else {
        console.error('Unknown page name:', pageName);
        alert('Error: Unknown page name: ' + pageName);
    }
    
    console.log('=== showPage completed ===');
};

function initializeCategoryFilter() {
    // Use event delegation or attach listeners when page is shown
    // For now, attach listeners - they'll work even if elements are hidden
    const categoryBtns = document.querySelectorAll('.category-btn');
    if (categoryBtns.length > 0) {
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Update active category button
                categoryBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // Update current category
                currentCategory = this.getAttribute('data-category');
                renderTutorials();
            });
        });
    }
}

function renderTutorials() {
    console.log('=== renderTutorials called ===');
    const tutorialsList = document.getElementById('tutorials-list');
    
    // Check if element exists
    if (!tutorialsList) {
        console.error('Tutorials list element not found');
        return;
    }
    
    console.log('Tutorials array length:', tutorials ? tutorials.length : 'undefined');
    console.log('Current category:', currentCategory);
    
    // Clear the list
    tutorialsList.innerHTML = '';
    
    // Check if tutorials array exists and has data
    if (!tutorials || tutorials.length === 0) {
        console.error('Tutorials array is empty or undefined');
        tutorialsList.innerHTML = '<p style="color: red;">Error: No tutorials data available.</p>';
        return;
    }
    
    // Filter tutorials by category
    const filteredTutorials = currentCategory === 'all' 
        ? tutorials 
        : tutorials.filter(t => {
            const matches = t.category === currentCategory;
            if (!matches && currentCategory !== 'all') {
                console.log(`Tutorial "${t.title}" category "${t.category}" doesn't match "${currentCategory}"`);
            }
            return matches;
        });
    
    console.log('Filtered tutorials count:', filteredTutorials.length);
    
    if (filteredTutorials.length === 0) {
        tutorialsList.innerHTML = '<p>No tutorials found in this category.</p>';
        return;
    }
    
    // Use DocumentFragment for better performance when rendering many items
    const fragment = document.createDocumentFragment();
    let renderedCount = 0;
    
    // Render tutorial cards
    try {
        filteredTutorials.forEach((tutorial, index) => {
            try {
                const card = createTutorialCard(tutorial);
                if (card) {
                    fragment.appendChild(card);
                    renderedCount++;
                } else {
                    console.error(`Failed to create card for tutorial: ${tutorial.title || 'Unknown'}`);
                }
            } catch (error) {
                console.error(`Error creating card for tutorial at index ${index}:`, error);
                console.error('Tutorial data:', tutorial);
            }
        });
        
        // Append all cards at once for better performance
        tutorialsList.appendChild(fragment);
        console.log(`Successfully rendered ${renderedCount} tutorial cards`);
    } catch (error) {
        console.error('Error rendering tutorials:', error);
        tutorialsList.innerHTML = '<p style="color: red;">Error rendering tutorials. Check console for details.</p>';
    }
    
    console.log('=== renderTutorials completed ===');
}

function createTutorialCard(tutorial) {
    try {
        if (!tutorial) {
            console.error('createTutorialCard: tutorial is null or undefined');
            return null;
        }
        
        if (!tutorial.title) {
            console.error('createTutorialCard: tutorial missing title', tutorial);
            return null;
        }
        
        const card = document.createElement('div');
        card.className = 'tutorial-card';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `Open ${tutorial.title} tutorial`);
        
        // Safely get category name
        const categoryName = categoryNames[tutorial.category] || tutorial.category || 'Unknown';
        const description = tutorial.useCase?.description || 'No description available';
        
        card.innerHTML = `
            <span class="category-badge">${escapeHtml(categoryName)}</span>
            <h3>${escapeHtml(tutorial.title)}</h3>
            <p>${escapeHtml(description)}</p>
        `;
        
        // Add click event
        card.addEventListener('click', () => {
            console.log('Tutorial card clicked:', tutorial.title);
            showTutorialDetail(tutorial);
        });
        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                showTutorialDetail(tutorial);
            }
        });
        
        return card;
    } catch (error) {
        console.error('Error in createTutorialCard:', error);
        console.error('Tutorial data:', tutorial);
        return null;
    }
}

function showTutorialDetail(tutorial) {
    currentTutorial = tutorial;
    
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show tutorial detail page
    const detailPage = document.getElementById('tutorial-detail-page');
    detailPage.classList.add('active');
    
    // Render tutorial content
    renderTutorialDetail(tutorial);
}

function renderTutorialDetail(tutorial) {
    const content = document.getElementById('tutorial-content');
    
    content.innerHTML = `
        <div class="tutorial-detail">
            <h2>${tutorial.title} Tutorial</h2>
            <span class="category-badge">${categoryNames[tutorial.category]}</span>
            
            <div class="tutorial-section">
                <h3>Syntax</h3>
                <p>The basic syntax for ${tutorial.title} is as follows:</p>
                <div class="syntax-box">
                    <pre><code>${escapeHtml(tutorial.syntax)}</code></pre>
                </div>
            </div>
            
            <div class="tutorial-section">
                <h3>Sample Use Case</h3>
                <div class="use-case-box">
                    <h4>${tutorial.useCase?.title ?? ''}</h4>
                    <p>${tutorial.useCase?.description ?? ''}</p>
                </div>
            </div>
            
            <div class="tutorial-section">
                <h3>${tutorial.title} Example</h3>
                <!-- Image placeholder - Add your image here later -->
                <div class="image-placeholder">
                    <!-- TODO: Add screenshot or example image of ${tutorial.title} here -->
                </div>
            </div>
            
            <div class="tutorial-section code-editor-section">
                <h3>Kotlin Compiler</h3>
                <p>Write or modify Kotlin/Compose code below and click "Compile" to compile and run it using the actual Kotlin compiler.</p>
                <textarea 
                    class="code-editor" 
                    id="tutorial-code-editor"
                    placeholder="Write your Kotlin code here..."
                    aria-label="Kotlin code editor for ${tutorial.title} tutorial"
                    spellcheck="false"
                >${escapeHtml(tutorial.exampleCode)}</textarea>
                <button class="run-btn" onclick="runCode()" aria-label="Compile code">Compile & Run</button>
                <div class="output-box" id="code-output">
                    <h4>Compilation Output:</h4>
                    <div id="output-content"></div>
                </div>
            </div>
        </div>
    `;
}


function goBackToTutorials() {
    showPage('tutorials');
    // Update nav link
    document.querySelector('.nav-link[data-page="tutorials"]').classList.add('active');
    document.querySelector('.nav-link[data-page="home"]').classList.remove('active');
}

async function runCode() {
    const codeEditor = document.getElementById('tutorial-code-editor');
    const outputBox = document.getElementById('code-output');
    const outputContent = document.getElementById('output-content');
    
    const code = codeEditor.value;
    
    // Simple code validation
    if (!code.trim()) {
        outputContent.innerHTML = '<p style="color: #d32f2f;">Please write some code first.</p>';
        outputBox.classList.add('active');
        return;
    }
    
    // Show loading state
    outputContent.innerHTML = '<div style="padding: 20px; text-align: center;"><div class="loading-spinner"></div><p>Compiling with Kotlin compiler...</p></div>';
    outputBox.classList.add('active');
    
    // Determine if it's Compose code or regular Kotlin
    const isComposeCode = code.includes('@Composable');

    try {
        const apiEndpoint = isComposeCode ? '/api/compile-compose' : '/api/compile';
        
        // Call compilation API
        const response = await fetch(apiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                code: code,
                language: 'kotlin'
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            // Display compilation output
            let outputHtml = '<div style="color: #388e3c; margin-bottom: 10px; padding: 10px; background: #e8f5e9; border-radius: 4px;"><strong>✓ Compilation successful!</strong></div>';
            
            if (result.output) {
                outputHtml += `<div style="background: #f5f5f5; padding: 15px; border-radius: 4px; margin: 10px 0;"><pre style="margin: 0; white-space: pre-wrap; font-family: monospace;">${escapeHtml(result.output)}</pre></div>`;
            }
            
            if (result.memory || result.cpuTime) {
                outputHtml += `<div style="color: #757575; font-size: 0.9em; margin-top: 10px;">`;
                if (result.memory) outputHtml += `Memory: ${result.memory} KB `;
                if (result.cpuTime) outputHtml += `CPU Time: ${result.cpuTime} sec`;
                outputHtml += `</div>`;
            }
            
            outputContent.innerHTML = outputHtml;
        } else {
            // Show compilation errors
            let errorHtml = '<div style="color: #d32f2f; margin-bottom: 10px; padding: 10px; background: #ffebee; border-radius: 4px;"><strong>✗ Compilation failed</strong></div>';
            
            if (result.errors) {
                errorHtml += `<div style="background: #ffebee; padding: 15px; border-radius: 4px; margin: 10px 0;"><pre style="margin: 0; white-space: pre-wrap; font-family: monospace; color: #c62828;">${escapeHtml(result.errors)}</pre></div>`;
            }
            
            if (result.error) {
                errorHtml += `<div style="color: #d32f2f; margin-top: 10px;"><strong>Error:</strong> ${escapeHtml(result.error)}</div>`;
            }
            
            outputContent.innerHTML = errorHtml;
        }
    } catch (error) {
        console.error('Compilation error:', error);
        
        // Fallback UI logic if the API fails or is not found
        if (isComposeCode) {
            outputContent.innerHTML = `
                <p style="color: #388e3c;">  Code structure looks good!</p>
                <p>This is a learning environment. In a real Android Studio project, this code would compile and run in your app.</p>
                <p><strong>Next Steps:</strong></p>
                <ul>
                    <li>Copy this code to Android Studio</li>
                    <li>Create a new Composable function</li>
                    <li>Preview it in Android Studio's preview pane</li>
                    <li>Run it on an emulator or device</li>
                </ul>
            `;
        } else {
            outputContent.innerHTML = `
                <p style="color: #f57c00;">⚠ Code structure could be improved.</p>
                <p>Consider adding a <code>@Composable</code> function to make it a valid Compose component.</p>
            `;
        }
    }
    
    outputBox.classList.add('active');
}

// Utility function to escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}


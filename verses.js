/* World English Bible (public domain) */
const D=[
['Philippians 4:13','I can do all things through Christ, who strengthens me.','Hard work is easier when you do not face it alone.','What hard thing can you ask God to help with today?'],
['Ephesians 4:32','And be kind to one another, tender hearted, forgiving each other, just as God also in Christ forgave you.','Forgiveness is a choice we can make because we were forgiven.','Who can you be kind to today?'],
['Colossians 3:23','And whatever you do, work heartily, as for the Lord, and not for men,','Chores and schoolwork count, even when nobody is watching.','Which job will you do your best on today?'],
['Psalm 119:105','Your word is a lamp to my feet, and a light for my path.','A lamp shows the next step, even if not the whole road.','What is one next step you need help seeing?'],
['Psalm 56:3','When I am afraid, I will put my trust in you.','Feeling afraid is normal. You can bring it to God.','What worries you, and who can you talk to about it?'],
['1 John 4:19','We love him, because he first loved us.','God moved toward us first.','How have you seen love from God or your family?'],
['1 Thessalonians 5:16-18','Always rejoice. Pray without ceasing. In everything give thanks, for this is the will of God in Christ Jesus toward you.','Thankfulness helps us notice what is good.','Name three things you are thankful for.'],
['Galatians 6:9','Let’s not be weary in doing good, for we will reap in due season, if we don’t give up.','Good habits grow slowly, like seeds.','What good thing will you keep doing?'],
['James 1:19','So, then, my beloved brothers, let every man be swift to hear, slow to speak, and slow to anger;','Listening first can stop an argument before it starts.','When can you listen before you talk today?'],
['1 Peter 5:7','casting all your worries on him, because he cares for you.','You do not have to carry worries by yourself.','What do you want to hand over in prayer?'],
['Matthew 5:16','Even so, let your light shine before men, that they may see your good works and glorify your Father who is in heaven.','Good actions can point people to God.','How can you help someone today?'],
['1 Timothy 4:12','Let no man despise your youth; but be an example to those who believe in word, in your way of life, in love, in spirit, in faith, and in purity.','You are not too young to set an example.','Where can you set an example this week?'],
['Romans 12:21','Don’t be overcome by evil, but overcome evil with good.','We can answer unkindness with something better.','What good response could you give to something unfair?'],
['John 3:16','For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life.','This verse sums up the good news of God’s love.','What does this verse tell you about God?']];
const VERSE=day=>D[Math.floor(Date.parse(day)/864e5)%D.length];

// Observer Pattern 
class YoutubeChannel {
    constructor() {
        this.subscribers = [];
    }
    subscribe(user) {
        this.subscribers.push(user);
        user.update(user.name + " have subscribed the channel.")
    }
    unsubscribe(user) {
        this.subscribers = this.subscribers.filter(sub => sub !== user);
        user.update(user.name + " have Unsubscribed the channel.")
    }
    notify(message) {
        this.subscribers.forEach(sub => sub.update(message))
    }
}

class User {
    constructor(name) {
        this.name = name;
    }
    update(data) {
        console.log(`${this.name}, ${data}`)
    }
}

let s = new YoutubeChannel();
let user1 = new User("Aman");
let user2 = new User("Amit");
s.subscribe(user1)
s.subscribe(user2)

s.notify("New video is live on the channel")